 /**
  * Add property occupancy targets
  *
  * Standalone domain foundation for Lumina Stay.
  * This module does not configure UI, API, or database integration.
  */

export interface OccupancyTargets {
  propertyId: string;
  targetPercent: string;
  periodStart: string;
  periodEnd: string;
}

export const OccupancyTargetsRequiredFields = [
  'propertyId', 'targetPercent', 'periodStart', 'periodEnd'
] as const;

export type OccupancyTargetsValidationResult = {
  valid: boolean;
  errors: string[];
};

/**
 * Checks that every required field is present and contains a non-empty string.
 */
export function validateOccupancyTargets(
  value: Partial<OccupancyTargets>
): OccupancyTargetsValidationResult {
  const errors: string[] = [];

  for (const field of OccupancyTargetsRequiredFields) {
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
