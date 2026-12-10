 /**
  * Add property utility consumption records
  *
  * Standalone domain foundation for Lumina Stay.
  * This module does not configure UI, API, or database integration.
  */

export interface UtilityConsumption {
  propertyId: string;
  utilityType: string;
  consumptionValue: string;
  recordedAt: string;
}

export const UtilityConsumptionRequiredFields = [
  'propertyId', 'utilityType', 'consumptionValue', 'recordedAt'
] as const;

export type UtilityConsumptionValidationResult = {
  valid: boolean;
  errors: string[];
};

/**
 * Checks that every required field is present and contains a non-empty string.
 */
export function validateUtilityConsumption(
  value: Partial<UtilityConsumption>
): UtilityConsumptionValidationResult {
  const errors: string[] = [];

  for (const field of UtilityConsumptionRequiredFields) {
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
