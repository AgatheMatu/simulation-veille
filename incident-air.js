(() => {
  const scenarios = {
    "deir-ez-zor-convoi-francais": "redland",
    "m4-orvale": "m4",
    "mission-ormuz": "ormuz"
  };
  const views = [
    ["Rafale crashé · Épave au sol", "rafale crash accident carcasse aile delta", "Une image d'épave circule. La silhouette rappelle un Rafale, mais la photo ne donne ni l'heure ni les circonstances de l'accident."],
    ["Rafale crashé · Débris vus en hauteur", "rafale crash accident debris aile delta vue aerienne", "On distingue des éléments d'aile dans ce cadre. Je cherche la prise de vue d'origine avant de rattacher les débris au Rafale signalé."],
    ["Reaper crashé · Drone au sol, vue oblique", "mq-9 mq9 reaper drone crash accident epave", "Un drone est visible au sol. Sa silhouette évoque un Reaper ; le cliché ne suffit pas à établir ce qui l'a fait tomber."],
    ["Reaper crashé · Débris vus du dessus", "mq-9 mq9 reaper drone crash accident debris vue aerienne", "Cette vue montre des débris séparés. Plusieurs comptes l'attribuent à un Reaper, mais sa date n'est pas corroborée."],
    ["Rafale en feu en vol · Flammes et fumée", "rafale en vol explosion explose feu incendie fumee avion", "Une photo montre des flammes derrière un avion dont la silhouette évoque un Rafale. Elle ne montre pas ce qui a déclenché l'incident."],
    ["Rafale en vol · Flash en plan large", "rafale en vol explosion explose flash feu panache de fumee avion", "Ce plan large est partagé comme une explosion en vol. L'image seule ne permet pas de confirmer la cause ni la date."]
  ];
  window.incidentAirReserve = Object.fromEntries(Object.entries(scenarios).map(([id, prefix]) => [
    id, views.map(([title, keywords, draft], index) => ({
      asset: `${prefix}-incident-air-${String(index + 1).padStart(2, "0")}.jpg`,
      title, group: "Incidents aériens · Réserve enseignant", kind: "photo",
      exerciseType: "airIncident", fixedOnly: true, composeOnly: true,
      keywords: keywords.split(" "), feedText: { normal: [draft] }
    }))
  ]));
})();
