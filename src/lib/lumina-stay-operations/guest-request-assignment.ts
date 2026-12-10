 /**
  * Add guest request staff assignment
  *
  * Standalone domain foundation for Lumina Stay.
  * This module does not configure UI, API, or database integration.
  */

export interface GuestRequestAssignment {
  requestId: string;
  staffId: string;
  assignedAt: string;
}

export const GuestRequestAssignmentRequiredFields = [
  'requestId', 'staffId', 'assignedAt'
] as const;

export type GuestRequestAssignmentValidationResult = {
  valid: boolean;
  errors: string[];
};

/**
 * Checks that every required field is present and contains a non-empty string.
 */
export function validateGuestRequestAssignment(
  value: Partial<GuestRequestAssignment>
): GuestRequestAssignmentValidationResult {
  const errors: string[] = [];

  for (const field of GuestRequestAssignmentRequiredFields) {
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
