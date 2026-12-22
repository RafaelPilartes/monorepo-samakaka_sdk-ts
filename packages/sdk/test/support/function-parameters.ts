/** Parameter order of each public function, to turn named arguments into positional ones. */
export const functionParameters: Record<string, string[]> = {
  computeMrzCheckDigit: ['value'],
  formatIban: ['input'],
  formatPhone: ['input', 'style'],
  validateBi: ['input'],
  validateIban: ['input'],
  validateNba: ['input'],
  validateNif: ['input', 'kind'],
  validatePassportMrz: ['line1', 'line2'],
  validatePhone: ['input'],
};
