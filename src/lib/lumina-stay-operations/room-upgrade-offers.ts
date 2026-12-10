 /**
  * Add room upgrade offer rules
  *
  * Standalone domain foundation for Lumina Stay.
  * This module does not configure UI, API, or database integration.
  */

export interface RoomUpgradeOffers {
  bookingId: string;
  offeredRoomType: string;
  upgradePrice: string;
  expiresAt: string;
}

export const RoomUpgradeOffersRequiredFields = [
  'bookingId', 'offeredRoomType', 'upgradePrice', 'expiresAt'
] as const;

export type RoomUpgradeOffersValidationResult = {
  valid: boolean;
  errors: string[];
};

/**
 * Checks that every required field is present and contains a non-empty string.
 */
export function validateRoomUpgradeOffers(
  value: Partial<RoomUpgradeOffers>
): RoomUpgradeOffersValidationResult {
  const errors: string[] = [];

  for (const field of RoomUpgradeOffersRequiredFields) {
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
