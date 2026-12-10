 /**
  * Add reservation no show tracking
  *
  * Standalone domain foundation for Lumina Stay.
  * This module does not configure UI, API, or database integration.
  */

export interface NoShowManagement {
  bookingId: string;
  expectedArrival: string;
  markedAt: string;
  reason: string;
}

export const NoShowManagementRequiredFields = [
  'bookingId', 'expectedArrival', 'markedAt', 'reason'
] as const;

export type NoShowManagementValidationResult = {
  valid: boolean;
  errors: string[];
};

/**
 * Checks that every required field is present and contains a non-empty string.
 */
export function validateNoShowManagement(
  value: Partial<NoShowManagement>
): NoShowManagementValidationResult {
  const errors: string[] = [];

  for (const field of NoShowManagementRequiredFields) {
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
