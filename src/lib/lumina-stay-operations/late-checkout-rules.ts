 /**
  * Add late checkout policy rules
  *
  * Standalone domain foundation for Lumina Stay.
  * This module does not configure UI, API, or database integration.
  */

export interface LateCheckoutRules {
  propertyId: string;
  allowedUntil: string;
  feeAmount: string;
  enabled: string;
}

export const LateCheckoutRulesRequiredFields = [
  'propertyId', 'allowedUntil', 'feeAmount', 'enabled'
] as const;

export type LateCheckoutRulesValidationResult = {
  valid: boolean;
  errors: string[];
};

/**
 * Checks that every required field is present and contains a non-empty string.
 */
export function validateLateCheckoutRules(
  value: Partial<LateCheckoutRules>
): LateCheckoutRulesValidationResult {
  const errors: string[] = [];

  for (const field of LateCheckoutRulesRequiredFields) {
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
