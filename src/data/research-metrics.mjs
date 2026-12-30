// Single source for the headline research numbers. Pages, the browser tool
// copy and the CV generator import these values, so a re-run updates one file
// instead of six. Narrative ranges and historical "before audit" numbers stay
// with the prose that explains them.

export const HF = {
  zhangPatients: 2008,
  zhangPatientsLabel: '2,008',
  outcomes: 4,
  predictors: 143,
  mimicAdmissions: 42990,
  mimicAdmissionsLabel: '42,990',
  mimicPatients: 18890,
  mimicPatientsLabel: '18,890',
  holdoutN: 8749,
  holdoutLabel: '8,749',
  holdoutDeaths: 1830,
  holdoutDeathsLabel: '1,830',
  auroc6m: '0.710',
  auroc28d: '0.781',
  auroc3m: '0.839',
  aurocReadmit: '0.650',
  transport6m: '0.599',
  retrain24: '0.801',
  gcsBaseline6m: '0.8266',
  gcsWith6m: '0.8352',
  gcsDelta6m: '+0.0086',
  gcsDelta28d: '+0.0138',
  gcsDeltaIcuControl: '+0.0104',
};

export const CARDS = {
  trials: 845,
  usable: 714,
};
