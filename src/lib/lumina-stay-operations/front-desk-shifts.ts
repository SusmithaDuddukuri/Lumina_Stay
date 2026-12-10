 /**
  * Add front desk shift records
  *
  * Standalone domain foundation for Lumina Stay.
  * This module does not configure UI, API, or database integration.
  */

export interface FrontDeskShifts {
  staffId: string;
  shiftStart: string;
  shiftEnd: string;
  shiftStatus: string;
}

export const FrontDeskShiftsRequiredFields = [
  'staffId', 'shiftStart', 'shiftEnd', 'shiftStatus'
] as const;

export type FrontDeskShiftsValidationResult = {
  valid: boolean;
  errors: string[];
};

/**
 * Checks that every required field is present and contains a non-empty string.
 */
export function validateFrontDeskShifts(
  value: Partial<FrontDeskShifts>
): FrontDeskShiftsValidationResult {
  const errors: string[] = [];

  for (const field of FrontDeskShiftsRequiredFields) {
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
