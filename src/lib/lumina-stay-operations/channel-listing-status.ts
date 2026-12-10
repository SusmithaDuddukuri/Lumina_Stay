 /**
  * Add distribution channel listing status
  *
  * Standalone domain foundation for Lumina Stay.
  * This module does not configure UI, API, or database integration.
  */

export interface ChannelListingStatus {
  propertyId: string;
  channelName: string;
  listingStatus: string;
  updatedAt: string;
}

export const ChannelListingStatusRequiredFields = [
  'propertyId', 'channelName', 'listingStatus', 'updatedAt'
] as const;

export type ChannelListingStatusValidationResult = {
  valid: boolean;
  errors: string[];
};

/**
 * Checks that every required field is present and contains a non-empty string.
 */
export function validateChannelListingStatus(
  value: Partial<ChannelListingStatus>
): ChannelListingStatusValidationResult {
  const errors: string[] = [];

  for (const field of ChannelListingStatusRequiredFields) {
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
