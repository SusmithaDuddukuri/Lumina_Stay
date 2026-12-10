 /**
  * Add housekeeping completion checklists
  *
  * Standalone domain foundation for Lumina Stay.
  * This module does not configure UI, API, or database integration.
  */

export interface HousekeepingChecklists {
  taskId: string;
  checklistItem: string;
  completedAt: string;
  completedBy: string;
}

export const HousekeepingChecklistsRequiredFields = [
  'taskId', 'checklistItem', 'completedAt', 'completedBy'
] as const;

export type HousekeepingChecklistsValidationResult = {
  valid: boolean;
  errors: string[];
};

/**
 * Checks that every required field is present and contains a non-empty string.
 */
export function validateHousekeepingChecklists(
  value: Partial<HousekeepingChecklists>
): HousekeepingChecklistsValidationResult {
  const errors: string[] = [];

  for (const field of HousekeepingChecklistsRequiredFields) {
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
