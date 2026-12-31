export type SummaryValue = string | number | boolean | null;

export interface EocSummaryResponse {
  eoc: Record<string, SummaryValue>;
  patient: Record<string, SummaryValue>;
  hcs: Record<string, SummaryValue>;
  pharmacy: Record<string, SummaryValue>;
  prescriber: Record<string, SummaryValue>;
}