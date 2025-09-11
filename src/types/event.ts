export type Severity = "BAJA" | "MEDIA" | "ALTA" | "CRÍTICA";
export type State = "NUEVO" | "EN_PROGRESO" | "RESUELTO" | "DESCARTADO";

export type AnalyzedEventResult = {
  summary: string | null
  severity: Severity | null
  suggestion: string | null
  labels: string[]
  keywords: string[]
}
