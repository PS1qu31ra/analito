export type Evidence = {
  code: string;
  description: string;
  sourceField: string;
  providedValue: string | number | boolean | null;
  ruleId: string;
};