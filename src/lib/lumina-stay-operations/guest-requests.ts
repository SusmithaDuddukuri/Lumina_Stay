 /**
  * Add guest service request tracking
  *
  * Standalone domain foundation for Lumina Stay.
  * This module does not configure UI, API, or database integration.
  */

export interface GuestRequests {
  guestId: string;
  requestType: string;
  description: string;
  requestedAt: string;
}

export const GuestRequestsRequiredFields = [
  'guestId', 'requestType', 'description', 'requestedAt'
] as const;

export type GuestRequestsValidationResult = {
  valid: boolean;
  errors: string[];
};

/**
 * Checks that every required field is present and contains a non-empty string.
 */
export function validateGuestRequests(
  value: Partial<GuestRequests>
): GuestRequestsValidationResult {
  const errors: string[] = [];

  for (const field of GuestRequestsRequiredFields) {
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
