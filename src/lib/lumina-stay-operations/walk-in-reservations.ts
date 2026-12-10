 /**
  * Add walk in reservation records
  *
  * Standalone domain foundation for Lumina Stay.
  * This module does not configure UI, API, or database integration.
  */

export interface WalkInReservations {
  guestName: string;
  roomType: string;
  arrivalDate: string;
  departureDate: string;
}

export const WalkInReservationsRequiredFields = [
  'guestName', 'roomType', 'arrivalDate', 'departureDate'
] as const;

export type WalkInReservationsValidationResult = {
  valid: boolean;
  errors: string[];
};

/**
 * Checks that every required field is present and contains a non-empty string.
 */
export function validateWalkInReservations(
  value: Partial<WalkInReservations>
): WalkInReservationsValidationResult {
  const errors: string[] = [];

  for (const field of WalkInReservationsRequiredFields) {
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
