 /**
  * Add property safety inspection checks
  *
  * Standalone domain foundation for Lumina Stay.
  * This module does not configure UI, API, or database integration.
  */

export interface PropertySafetyChecks {
  propertyId: string;
  checkType: string;
  checkedBy: string;
  checkedAt: string;
}

export const PropertySafetyChecksRequiredFields = [
  'propertyId', 'checkType', 'checkedBy', 'checkedAt'
] as const;

export type PropertySafetyChecksValidationResult = {
  valid: boolean;
  errors: string[];
};

/**
 * Checks that every required field is present and contains a non-empty string.
 */
export function validatePropertySafetyChecks(
  value: Partial<PropertySafetyChecks>
): PropertySafetyChecksValidationResult {
  const errors: string[] = [];

  for (const field of PropertySafetyChecksRequiredFields) {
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
