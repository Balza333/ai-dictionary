// Dictionary-backed cards keep the original term ID. A card-only entry may
// supply its own ID, name, English, translation and definition instead.
const ABBREVIATION_CARD_ENTRIES = [
  ...['kpi', 'kgi', 'csf', 'bcp', 'bcm', 'rfi', 'rfp'].map(termId => ({termId, field: 'strategy'})),
  ...['wbs', 'qcd', 'itil', 'sla', 'slm', 'devops'].map(termId => ({termId, field: 'management'})),
  ...['ram', 'rom', 'saas', 'paas', 'iaas', 'dns', 'dhcp'].map(termId => ({termId, field: 'technology'}))
];

const ABBREVIATION_CARDS = ABBREVIATION_CARD_ENTRIES.flatMap(entry => {
  const term = entry.termId
    ? IT_PASSPORT_MATERIAL.terms.find(term => term.id === entry.termId)
    : entry;
  if (!term?.english || !term.definition) return [];
  return [{
    id: entry.termId ?? entry.id,
    field: entry.field,
    name: term.abbreviation ?? term.name,
    english: term.english,
    translation: term.translation,
    definition: term.definition
  }];
});
