 /**
  * Add front desk cash reconciliation
  *
  * Standalone domain foundation for Lumina Stay.
  * This module does not configure UI, API, or database integration.
  */

export interface CashDrawerReconciliation {
  shiftId: string;
  openingBalance: string;
  closingBalance: string;
  reconciledAt: string;
}

export const CashDrawerReconciliationRequiredFields = [
  'shiftId', 'openingBalance', 'closingBalance', 'reconciledAt'
] as const;

export type CashDrawerReconciliationValidationResult = {
  valid: boolean;
  errors: string[];
};

/**
 * Checks that every required field is present and contains a non-empty string.
 */
export function validateCashDrawerReconciliation(
  value: Partial<CashDrawerReconciliation>
): CashDrawerReconciliationValidationResult {
  const errors: string[] = [];

  for (const field of CashDrawerReconciliationRequiredFields) {
    const fieldValue = value[field];

    if (typeof fieldValue !== "string" || fieldValue.trim().length === 0) {
      errors.push("$" + field + " is required.");
    }
  }

  return {
    valid: errors.length === 0,
    errors
  };
}
