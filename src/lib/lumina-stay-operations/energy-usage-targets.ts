 /**
  * Add property energy usage targets
  *
  * Standalone domain foundation for Lumina Stay.
  * This module does not configure UI, API, or database integration.
  */

export interface EnergyUsageTargets {
  propertyId: string;
  targetValue: string;
  measurementUnit: string;
  periodEnd: string;
}

export const EnergyUsageTargetsRequiredFields = [
  'propertyId', 'targetValue', 'measurementUnit', 'periodEnd'
] as const;

export type EnergyUsageTargetsValidationResult = {
  valid: boolean;
  errors: string[];
};

/**
 * Checks that every required field is present and contains a non-empty string.
 */
export function validateEnergyUsageTargets(
  value: Partial<EnergyUsageTargets>
): EnergyUsageTargetsValidationResult {
  const errors: string[] = [];

  for (const field of EnergyUsageTargetsRequiredFields) {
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
