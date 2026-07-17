import type { Conclusion } from './conclusion.js';
import type { Evidence } from './evidence.js';
import type { ConfidenceLevel } from '../value-objects/confidence-level.js';
import type { InterpretationStatus } from '../value-objects/interpretation-status.js';

export type Interpretation = {
  id: string;
  module: string;
  status: InterpretationStatus;
  evidence: Evidence[];
  conclusions: Conclusion[];
  warnings: string[];
  limitations: string[];
  confidence: ConfidenceLevel;
  appliedRules: string[];
  createdAt: Date;
};