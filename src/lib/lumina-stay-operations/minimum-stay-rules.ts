 /**
  * Add minimum stay restrictions
  *
  * Standalone domain foundation for Lumina Stay.
  * This module does not configure UI, API, or database integration.
  */

export interface MinimumStayRules {
  roomTypeId: string;
  startDate: string;
  endDate: string;
  minimumNights: string;
}

export const MinimumStayRulesRequiredFields = [
  'roomTypeId', 'startDate', 'endDate', 'minimumNights'
] as const;

export type MinimumStayRulesValidationResult = {
  valid: boolean;
  errors: string[];
};

/**
 * Checks that every required field is present and contains a non-empty string.
 */
export function validateMinimumStayRules(
  value: Partial<MinimumStayRules>
): MinimumStayRulesValidationResult {
  const errors: string[] = [];

  for (const field of MinimumStayRulesRequiredFields) {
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
