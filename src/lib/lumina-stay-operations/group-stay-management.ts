 /**
  * Add group stay coordination
  *
  * Standalone domain foundation for Lumina Stay.
  * This module does not configure UI, API, or database integration.
  */

export interface GroupStayManagement {
  groupName: string;
  organizerId: string;
  arrivalDate: string;
  departureDate: string;
}

export const GroupStayManagementRequiredFields = [
  'groupName', 'organizerId', 'arrivalDate', 'departureDate'
] as const;

export type GroupStayManagementValidationResult = {
  valid: boolean;
  errors: string[];
};

/**
 * Checks that every required field is present and contains a non-empty string.
 */
export function validateGroupStayManagement(
  value: Partial<GroupStayManagement>
): GroupStayManagementValidationResult {
  const errors: string[] = [];

  for (const field of GroupStayManagementRequiredFields) {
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
