// Dzeard Kelas Core: progress, unlock rules, bookmarks, streak, and helpers
const DZ_PROGRESS_KEY = 'dzeard_kelas_progress_v1';

function dzDefaultProgress() {
  return {
    completedModules: {}, // { "dzeard:1-1": true }
    passedQuizzes: {},    // { "dzeard:l1": { bestCorrect: 4, bestScore: 3600, total: 4, attempts: 1, passedAt: "2026-12-23" } }
    quizHistory: {},      // { "dzeard:l1": { bestCorrect: 2, bestScore: 1400, total: 4, attempts: 1 } }
    bookmarks: {},        // { "dzeard:1-1": true }
    lastVisited: null,    // { kelasId, levelId, moduleId, at }
    streak: { count: 0, lastDate: null },
  };
}

function dzLoadProgress() {
  try {
    const raw = localStorage.getItem(DZ_PROGRESS_KEY);
    if (!raw) return dzDefaultProgress();
    const parsed = JSON.parse(raw);
    return {
      ...dzDefaultProgress(),
      ...parsed,
      completedModules: parsed.completedModules || {},
      passedQuizzes: parsed.passedQuizzes || {},
      quizHistory: parsed.quizHistory || {},
      bookmarks: parsed.bookmarks || {},
      streak: parsed.streak || { count: 0, lastDate: null },
    };
  } catch (e) {
    return dzDefaultProgress();
  }
}

function dzSaveProgress(prog) {
  localStorage.setItem(DZ_PROGRESS_KEY, JSON.stringify(prog));
}

function dzResetProgress() {
  localStorage.removeItem(DZ_PROGRESS_KEY);
  return dzDefaultProgress();
}

function dzTodayKey() {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function dzTouchStreak(prog) {
  const today = dzTodayKey();
  const last = prog.streak && prog.streak.lastDate;
  if (last === today) return;
  if (last) {
    const prev = new Date(last + 'T00:00:00');
    const now = new Date(today + 'T00:00:00');
    const diffDays = Math.round((now - prev) / 86400000);
    if (diffDays === 1) {
      prog.streak = { count: (prog.streak.count || 0) + 1, lastDate: today };
    } else {
      prog.streak = { count: 1, lastDate: today };
    }
  } else {
    prog.streak = { count: 1, lastDate: today };
  }
}

function dzGetAllKelas() {
  return Array.isArray(window.DZ_KELAS) ? window.DZ_KELAS : [];
}

function dzGetKelas(id) {
  const list = dzGetAllKelas();
  return list.find((k) => k.id === id) || null;
}

function dzGetLevel(kelas, levelId) {
  if (!kelas) return null;
  return kelas.levels.find((l) => l.id === levelId) || null;
}

function dzFindModule(kelas, moduleId) {
  if (!kelas) return null;
  for (let li = 0; li < kelas.levels.length; li++) {
    const level = kelas.levels[li];
    const mi = level.modules.findIndex((m) => m.id === moduleId);
    if (mi !== -1) {
      return { level, levelIndex: li, mod: level.modules[mi], modIndex: mi };
    }
  }
  return null;
}

function dzModKey(kelasId, moduleId) {
  return `${kelasId}:${moduleId}`;
}

function dzQuizKey(kelasId, levelId) {
  return `${kelasId}:${levelId}`;
}

function dzIsModuleDone(prog, kelasId, moduleId) {
  return !!prog.completedModules[dzModKey(kelasId, moduleId)];
}

function dzIsQuizPassed(prog, kelasId, levelId) {
  return !!prog.passedQuizzes[dzQuizKey(kelasId, levelId)];
}

function dzIsBookmarked(prog, kelasId, moduleId) {
  return !!prog.bookmarks[dzModKey(kelasId, moduleId)];
}

function dzToggleBookmark(kelasId, moduleId) {
  const prog = dzLoadProgress();
  const key = dzModKey(kelasId, moduleId);
  if (prog.bookmarks[key]) {
    delete prog.bookmarks[key];
    dzSaveProgress(prog);
    return false;
  }
  prog.bookmarks[key] = true;
  dzSaveProgress(prog);
  return true;
}

function dzMarkModuleDone(kelasId, levelId, moduleId) {
  const prog = dzLoadProgress();
  prog.completedModules[dzModKey(kelasId, moduleId)] = true;
  prog.lastVisited = { kelasId, levelId, moduleId, at: Date.now() };
  dzTouchStreak(prog);
  dzSaveProgress(prog);
  return prog;
}

function dzRecordQuizResult(kelasId, levelId, correct, total, score, passCorrect) {
  const prog = dzLoadProgress();
  const key = dzQuizKey(kelasId, levelId);
  const prev = prog.quizHistory[key] || { bestCorrect: 0, bestScore: 0, total, attempts: 0 };
  const nextHist = {
    bestCorrect: Math.max(prev.bestCorrect || 0, correct),
    bestScore: Math.max(prev.bestScore || 0, score),
    total,
    attempts: (prev.attempts || 0) + 1,
    lastAt: dzTodayKey(),
  };
  prog.quizHistory[key] = nextHist;
  const passed = correct >= passCorrect;
  if (passed) {
    prog.passedQuizzes[key] = {
      bestCorrect: nextHist.bestCorrect,
      bestScore: nextHist.bestScore,
      total,
      attempts: nextHist.attempts,
      passedAt: dzTodayKey(),
    };
  }
  dzTouchStreak(prog);
  dzSaveProgress(prog);
  return { passed, history: nextHist, prog };
}

function dzIsLevelMemberRequired(levelIndex) {
  return levelIndex > 0;
}

function dzIsMemberAccessOk() {
  try {
    if (typeof loadStore === 'function' && typeof isMemberUnlocked === 'function') {
      return isMemberUnlocked(loadStore());
    }
  } catch (e) {}
  return false;
}

function dzGetLevelLockReason(prog, kelas, levelIndex, memberUnlocked) {
  const hasMember = typeof memberUnlocked === 'boolean' ? memberUnlocked : dzIsMemberAccessOk();
  if (dzIsLevelMemberRequired(levelIndex) && !hasMember) return 'member';
  if (!dzIsLevelUnlocked(prog, kelas, levelIndex)) return 'prereq';
  return null;
}

function dzIsLevelUnlocked(prog, kelas, levelIndex) {
  if (levelIndex === 0) return true;
  const prevLevel = kelas.levels[levelIndex - 1];
  return dzIsQuizPassed(prog, kelas.id, prevLevel.id);
}

function dzIsModuleUnlocked(prog, kelas, levelIndex, modIndex) {
  if (!dzIsLevelUnlocked(prog, kelas, levelIndex)) return false;
  if (modIndex === 0) return true;
  const prevMod = kelas.levels[levelIndex].modules[modIndex - 1];
  return dzIsModuleDone(prog, kelas.id, prevMod.id);
}

function dzIsQuizUnlocked(prog, kelas, levelIndex) {
  if (!dzIsLevelUnlocked(prog, kelas, levelIndex)) return false;
  const level = kelas.levels[levelIndex];
  return level.modules.every((m) => dzIsModuleDone(prog, kelas.id, m.id));
}

function dzGetKelasStats(prog, kelas) {
  let totalModules = 0;
  let doneModules = 0;
  let totalQuizzes = kelas.levels.length;
  let passedQuizzes = 0;

  kelas.levels.forEach((l) => {
    totalModules += l.modules.length;
    l.modules.forEach((m) => {
      if (dzIsModuleDone(prog, kelas.id, m.id)) doneModules++;
    });
    if (dzIsQuizPassed(prog, kelas.id, l.id)) passedQuizzes++;
  });

  const totalSteps = totalModules + totalQuizzes;
  const doneSteps = doneModules + passedQuizzes;
  const percent = totalSteps ? Math.round((doneSteps / totalSteps) * 100) : 0;

  return {
    totalModules,
    doneModules,
    totalQuizzes,
    passedQuizzes,
    totalSteps,
    doneSteps,
    percent,
    mastered: totalSteps > 0 && doneSteps === totalSteps,
  };
}

function dzGetOverallStats(prog) {
  const list = dzGetAllKelas();
  let totalSteps = 0;
  let doneSteps = 0;
  let totalModules = 0;
  let doneModules = 0;
  let passedQuizzes = 0;
  let totalQuizzes = 0;

  list.forEach((k) => {
    const s = dzGetKelasStats(prog, k);
    totalSteps += s.totalSteps;
    doneSteps += s.doneSteps;
    totalModules += s.totalModules;
    doneModules += s.doneModules;
    passedQuizzes += s.passedQuizzes;
    totalQuizzes += s.totalQuizzes;
  });

  return {
    totalSteps,
    doneSteps,
    totalModules,
    doneModules,
    passedQuizzes,
    totalQuizzes,
    percent: totalSteps ? Math.round((doneSteps / totalSteps) * 100) : 0,
    bookmarkCount: Object.keys(prog.bookmarks).length,
    streak: prog.streak ? prog.streak.count || 0 : 0,
  };
}

function dzGetNextAction(prog) {
  const list = dzGetAllKelas();
  if (!list.length) return null;

  // Prefer the class the user last visited if it still has incomplete items
  const ordered = [...list];
  if (prog.lastVisited && prog.lastVisited.kelasId) {
    const idx = ordered.findIndex((k) => k.id === prog.lastVisited.kelasId);
    if (idx > 0) {
      const [item] = ordered.splice(idx, 1);
      ordered.unshift(item);
    }
  }

  for (const kelas of ordered) {
    for (let li = 0; li < kelas.levels.length; li++) {
      const level = kelas.levels[li];
      for (let mi = 0; mi < level.modules.length; mi++) {
        const mod = level.modules[mi];
        if (!dzIsModuleDone(prog, kelas.id, mod.id)) {
          return {
            type: 'module',
            kelas,
            level,
            mod,
            href: `modul.html?kelas=${encodeURIComponent(kelas.id)}&modul=${encodeURIComponent(mod.id)}`,
            label: `${kelas.name} · Level ${li + 1}`,
            title: mod.title,
            cta: 'Lanjutkan Modul',
          };
        }
      }
      if (!dzIsQuizPassed(prog, kelas.id, level.id)) {
        return {
          type: 'quiz',
          kelas,
          level,
          href: `kuis.html?kelas=${encodeURIComponent(kelas.id)}&level=${encodeURIComponent(level.id)}`,
          label: `${kelas.name} · Level ${li + 1}`,
          title: `Kuis Tantangan: ${level.title}`,
          cta: 'Kerjakan Kuis Level',
        };
      }
    }
  }

  // Everything mastered
  const first = list[0];
  return {
    type: 'done',
    kelas: first,
    href: `kelas.html?id=${encodeURIComponent(first.id)}`,
    label: 'Semua Kelas Selesai',
    title: 'Kamu telah menyelesaikan seluruh kurikulum Dzeard.',
    cta: 'Ulas Kembali',
  };
}

function dzGetBookmarkedItems(prog) {
  const out = [];
  Object.keys(prog.bookmarks).forEach((key) => {
    const [kelasId, moduleId] = key.split(':');
    const kelas = dzGetKelas(kelasId);
    if (!kelas) return;
    const found = dzFindModule(kelas, moduleId);
    if (!found) return;
    out.push({
      kelasId,
      kelasName: kelas.name,
      moduleId,
      title: found.mod.title,
      levelNum: found.levelIndex + 1,
      time: found.mod.time,
      href: `modul.html?kelas=${encodeURIComponent(kelasId)}&modul=${encodeURIComponent(moduleId)}`,
    });
  });
  return out;
}

function dzGetNextTargetInKelas(kelas, levelIndex, modIndex) {
  const level = kelas.levels[levelIndex];
  if (modIndex + 1 < level.modules.length) {
    const nextMod = level.modules[modIndex + 1];
    return {
      type: 'module',
      label: 'Lanjut ke Modul Berikutnya',
      title: nextMod.title,
      href: `modul.html?kelas=${encodeURIComponent(kelas.id)}&modul=${encodeURIComponent(nextMod.id)}`,
    };
  }
  return {
    type: 'quiz',
    label: `Buka Kuis Tantangan Level ${levelIndex + 1}`,
    title: level.title,
    href: `kuis.html?kelas=${encodeURIComponent(kelas.id)}&level=${encodeURIComponent(level.id)}`,
  };
}
