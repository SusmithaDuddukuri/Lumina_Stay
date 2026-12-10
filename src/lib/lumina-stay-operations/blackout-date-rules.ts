 /**
  * Add booking blackout date rules
  *
  * Standalone domain foundation for Lumina Stay.
  * This module does not configure UI, API, or database integration.
  */

export interface BlackoutDateRules {
  propertyId: string;
  startDate: string;
  endDate: string;
  reason: string;
}

export const BlackoutDateRulesRequiredFields = [
  'propertyId', 'startDate', 'endDate', 'reason'
] as const;

export type BlackoutDateRulesValidationResult = {
  valid: boolean;
  errors: string[];
};

/**
 * Checks that every required field is present and contains a non-empty string.
 */
export function validateBlackoutDateRules(
  value: Partial<BlackoutDateRules>
): BlackoutDateRulesValidationResult {
  const errors: string[] = [];

  for (const field of BlackoutDateRulesRequiredFields) {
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
