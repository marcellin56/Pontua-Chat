export interface CriterionScore {
  id: string;
  name: string;
  score: number;
  justification: string;
}

export interface RewriteSuggestion {
  original: string;
  optimized: string;
}

export interface FinalConsiderations {
  summary: string;
  recommendations: string[];
  tmaImpact: string;
}

export interface AnalysisResult {
  criteria: CriterionScore[];
  overallScore: number;
  classification: 'Crítico' | 'Regular' | 'Bom' | 'Excelente';
  strengths: string[];
  improvements: string[];
  tmaOpportunities: string[];
  practicalSuggestions: string[];
  rewrites: RewriteSuggestion[];
  finalConsiderations: FinalConsiderations;
}

export enum Classification {
  CRITICAL = 'Crítico',
  REGULAR = 'Regular',
  GOOD = 'Bom',
  EXCELLENT = 'Excelente',
}