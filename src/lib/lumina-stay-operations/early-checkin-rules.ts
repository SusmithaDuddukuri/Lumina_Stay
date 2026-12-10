 /**
  * Add early check in policy rules
  *
  * Standalone domain foundation for Lumina Stay.
  * This module does not configure UI, API, or database integration.
  */

export interface EarlyCheckinRules {
  propertyId: string;
  allowedFrom: string;
  feeAmount: string;
  enabled: string;
}

export const EarlyCheckinRulesRequiredFields = [
  'propertyId', 'allowedFrom', 'feeAmount', 'enabled'
] as const;

export type EarlyCheckinRulesValidationResult = {
  valid: boolean;
  errors: string[];
};

/**
 * Checks that every required field is present and contains a non-empty string.
 */
export function validateEarlyCheckinRules(
  value: Partial<EarlyCheckinRules>
): EarlyCheckinRulesValidationResult {
  const errors: string[] = [];

  for (const field of EarlyCheckinRulesRequiredFields) {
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
