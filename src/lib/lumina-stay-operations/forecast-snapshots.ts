 /**
  * Add occupancy forecast snapshots
  *
  * Standalone domain foundation for Lumina Stay.
  * This module does not configure UI, API, or database integration.
  */

export interface ForecastSnapshots {
  propertyId: string;
  forecastDate: string;
  expectedOccupancy: string;
  createdAt: string;
}

export const ForecastSnapshotsRequiredFields = [
  'propertyId', 'forecastDate', 'expectedOccupancy', 'createdAt'
] as const;

export type ForecastSnapshotsValidationResult = {
  valid: boolean;
  errors: string[];
};

/**
 * Checks that every required field is present and contains a non-empty string.
 */
export function validateForecastSnapshots(
  value: Partial<ForecastSnapshots>
): ForecastSnapshotsValidationResult {
  const errors: string[] = [];

  for (const field of ForecastSnapshotsRequiredFields) {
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
