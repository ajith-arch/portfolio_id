const Catalog = (() => {
  const { types, roles, levels, paths, workshops } = Data.catalog;
  const descriptions = [
    "Understand the core concepts, capabilities and real-world uses of generative AI.",
    "Apply ethical, responsible and inclusive AI principles in your creative work.",
    "Create, iterate and enhance content using Adobe Firefly.",
  ];
  function items(s) {
    const courses = s.courses.map((m, i) => ({
      ...m,
      type: 0,
      level: [0, 0, 0, 0, 1, 1, 0, 1, 0, 1, 1, 2][i],
      role: 0,
      action: "course:" + i,
      art: i % 6,
    }));
    const extras = Data.electives.map((c, i) => ({
      ...c,
      type: 0,
      percent: s.extras.includes(c.id) ? 100 : 0,
      art: i === 1 ? 6 : (i + 3) % 6,
    }));
    const all = [...courses, ...extras];
    const collections = paths.map(([name, role, level, ids], i) => {
      const members = ids.map((id) => all.find((c) => c.id === id));
      return {
        id: "p" + i,
        name,
        role,
        level,
        type: 1,
        art: 7,
        members,
        minutes: members.reduce((sum, c) => sum + c.minutes, 0),
        percent: Math.round(
          (100 * members.filter((c) => c.percent === 100).length) /
            members.length,
        ),
        summary: i
          ? "Build practical skills across " +
            members.length +
            " guided modules."
          : "A complete learning path to build practical AI skills for creative roles.",
      };
    });
    const live = workshops.map(([name, role, level, minutes, summary], i) => ({
      id: "w" + i,
      name,
      role,
      level,
      minutes,
      summary,
      type: 2,
      art: 4,
      registered: i === 0 ? s.registered : s.reservations.includes("w" + i),
    }));
    const certs = [...Data.certificates, Data.pathway].map((name, i) => ({
      id: "c" + i,
      name,
      role: [0, 3, 0][i],
      level: i === 2 ? 1 : 0,
      type: 3,
      art: 7,
      summary:
        i === 2
          ? "Complete the creative pathway and pass the AI assessment."
          : "Recognition of your demonstrated skills in " + name + ".",
      earned: s.certificates.includes(name),
    }));
    const lead = courses
      .slice(8, 11)
      .map((c, i) => ({
        ...c,
        art: i,
        summary: descriptions[i],
        badge: ["Featured", "Recommended", "Popular"][i],
      }));
    return [
      ...lead,
      ...extras.slice(0, 2),
      collections[0],
      ...courses.slice(0, 8),
      courses[11],
      ...extras.slice(2),
      ...collections.slice(1),
      ...live,
      ...certs,
    ];
  }
  return { items, roles, levels, types };
})();
