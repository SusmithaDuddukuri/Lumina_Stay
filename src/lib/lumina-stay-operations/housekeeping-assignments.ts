 /**
  * Add housekeeping task assignments
  *
  * Standalone domain foundation for Lumina Stay.
  * This module does not configure UI, API, or database integration.
  */

export interface HousekeepingAssignments {
  roomId: string;
  staffId: string;
  taskType: string;
  scheduledAt: string;
}

export const HousekeepingAssignmentsRequiredFields = [
  'roomId', 'staffId', 'taskType', 'scheduledAt'
] as const;

export type HousekeepingAssignmentsValidationResult = {
  valid: boolean;
  errors: string[];
};

/**
 * Checks that every required field is present and contains a non-empty string.
 */
export function validateHousekeepingAssignments(
  value: Partial<HousekeepingAssignments>
): HousekeepingAssignmentsValidationResult {
  const errors: string[] = [];

  for (const field of HousekeepingAssignmentsRequiredFields) {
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
