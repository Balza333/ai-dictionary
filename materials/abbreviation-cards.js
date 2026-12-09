// Dictionary-backed cards keep the original term ID. A card-only entry may
// supply its own ID, name, English, translation and definition instead.
const ABBREVIATION_CARD_ENTRIES = [
  ...['kpi', 'kgi', 'csf', 'bcp', 'bcm', 'rfi', 'rfp'].map(termId => ({termId, field: 'strategy'})),
  ...['wbs', 'qcd', 'itil', 'sla', 'slm', 'devops'].map(termId => ({termId, field: 'management'})),
  ...['ram', 'rom', 'saas', 'paas', 'iaas', 'dns', 'dhcp'].map(termId => ({termId, field: 'technology'})),
  ...['swot', 'pdca', 'csr', 'ooda', 'dx', 'roe', 'roa', 'ppm', 'four-p', 'crm', 'scm', 'erp', 'bpr', 'bpm', 'rto', 'rpo']
    .map(termId => ({termId, field: 'strategy'})),
  ...['mfa', 'xor', 'cpu', 'gpu', 'raid', 'mtbf', 'mttr', 'rdb', 'sql', 'tcp-ip', 'http', 'vpn']
    .map(termId => ({termId, field: 'technology'})),
  {id: 'card-llm', termId: 'term-1', material: 'ai-dictionary', field: 'technology', english: 'Large Language Model'}
];
const ABBREVIATION_CARD_TRANSLATIONS = {
  swot: '強み・弱み・機会・脅威',
  pdca: '計画・実行・評価・改善'
};
// The cards can clarify definitions without changing the shared dictionary or its recorded clips.
const ABBREVIATION_CARD_DEFINITIONS = {
  rfi: '調達先の候補企業に製品やサービスなどの情報提供を求める文書。',
  rfp: '調達要件を示し、候補企業に具体的な提案を求める文書。',
  ram: '任意の位置に直接アクセスできるメモリ。一般的な主記憶用RAMは揮発性。',
  raid: '複数の記憶装置を一つとして扱い、方式に応じて性能や耐障害性を高める技術。RAID 0には冗長性がない。',
  qcd: '品質、コスト、納期の三つの観点から仕事や成果物を管理する考え方。',
  rpo: '障害時に、どの時点までのデータを復旧するかを定めた目標。',
  'card-llm': '大量のデータから言語のパターンを学習し、文章生成や質問応答などを行う大規模なAIモデル。'
};

const ABBREVIATION_CARDS = [
  ...ABBREVIATION_CARD_ENTRIES.map(entry => {
    const material = entry.material === 'ai-dictionary' ? AI_DICTIONARY_MATERIAL : IT_PASSPORT_MATERIAL;
    const term = material.terms.find(term => term.id === entry.termId);
    return {
      id: entry.id ?? entry.termId,
      field: entry.field,
      name: term.abbreviation ?? term.name,
      english: entry.english ?? term.english,
      translation: ABBREVIATION_CARD_TRANSLATIONS[term.id] ?? term.translation ?? term.english,
      definition: ABBREVIATION_CARD_DEFINITIONS[entry.id ?? entry.termId] ?? term.definition ?? term.description,
      audio: term.pronunciationPreview ?? cardAudioPath(entry.id ?? entry.termId)
    };
  }),
  ...Object.entries(ABBREVIATION_CARD_TERMS).flatMap(([field, rows]) =>
    rows.map(([id, name, english, translation, definition]) =>
      ({id: 'card-' + id, field, name, english, translation, definition, audio: cardAudioPath('card-' + id)})))
];

function cardAudioPath(id) {
  return 'commute-media/abbreviation-cards/' + id + '.mp3';
}
