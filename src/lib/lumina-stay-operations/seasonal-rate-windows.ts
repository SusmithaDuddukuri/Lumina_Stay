 /**
  * Add seasonal pricing windows
  *
  * Standalone domain foundation for Lumina Stay.
  * This module does not configure UI, API, or database integration.
  */

export interface SeasonalRateWindows {
  propertyId: string;
  seasonName: string;
  startDate: string;
  endDate: string;
}

export const SeasonalRateWindowsRequiredFields = [
  'propertyId', 'seasonName', 'startDate', 'endDate'
] as const;

export type SeasonalRateWindowsValidationResult = {
  valid: boolean;
  errors: string[];
};

/**
 * Checks that every required field is present and contains a non-empty string.
 */
export function validateSeasonalRateWindows(
  value: Partial<SeasonalRateWindows>
): SeasonalRateWindowsValidationResult {
  const errors: string[] = [];

  for (const field of SeasonalRateWindowsRequiredFields) {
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
