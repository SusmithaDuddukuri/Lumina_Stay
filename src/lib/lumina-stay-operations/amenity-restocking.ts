 /**
  * Add amenity restocking records
  *
  * Standalone domain foundation for Lumina Stay.
  * This module does not configure UI, API, or database integration.
  */

export interface AmenityRestocking {
  roomId: string;
  amenityName: string;
  quantity: string;
  restockedAt: string;
}

export const AmenityRestockingRequiredFields = [
  'roomId', 'amenityName', 'quantity', 'restockedAt'
] as const;

export type AmenityRestockingValidationResult = {
  valid: boolean;
  errors: string[];
};

/**
 * Checks that every required field is present and contains a non-empty string.
 */
export function validateAmenityRestocking(
  value: Partial<AmenityRestocking>
): AmenityRestockingValidationResult {
  const errors: string[] = [];

  for (const field of AmenityRestockingRequiredFields) {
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
