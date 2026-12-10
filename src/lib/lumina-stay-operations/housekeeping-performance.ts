 /**
  * Add housekeeping performance metrics
  *
  * Standalone domain foundation for Lumina Stay.
  * This module does not configure UI, API, or database integration.
  */

export interface HousekeepingPerformance {
  staffId: string;
  completedTasks: string;
  periodStart: string;
  periodEnd: string;
}

export const HousekeepingPerformanceRequiredFields = [
  'staffId', 'completedTasks', 'periodStart', 'periodEnd'
] as const;

export type HousekeepingPerformanceValidationResult = {
  valid: boolean;
  errors: string[];
};

/**
 * Checks that every required field is present and contains a non-empty string.
 */
export function validateHousekeepingPerformance(
  value: Partial<HousekeepingPerformance>
): HousekeepingPerformanceValidationResult {
  const errors: string[] = [];

  for (const field of HousekeepingPerformanceRequiredFields) {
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
