/** An error found in the data. There is no field for a contact, and the API refuses unknown ones. */
export interface CorrectionRequest {
  /** What is wrong, e.g. `/v1/banks/BAI`. */
  path: string;
  /** Left out when something is missing. */
  field?: string;
  /** What it should say. */
  suggestion: string;
  /** Web address of an official text or page that proves it. */
  evidenceUrl: string;
}

export interface CorrectionReceipt {
  id: string;
}
