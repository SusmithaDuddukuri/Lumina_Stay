 /**
  * Add lost and found item tracking
  *
  * Standalone domain foundation for Lumina Stay.
  * This module does not configure UI, API, or database integration.
  */

export interface LostAndFound {
  itemName: string;
  foundLocation: string;
  foundAt: string;
  storageStatus: string;
}

export const LostAndFoundRequiredFields = [
  'itemName', 'foundLocation', 'foundAt', 'storageStatus'
] as const;

export type LostAndFoundValidationResult = {
  valid: boolean;
  errors: string[];
};

/**
 * Checks that every required field is present and contains a non-empty string.
 */
export function validateLostAndFound(
  value: Partial<LostAndFound>
): LostAndFoundValidationResult {
  const errors: string[] = [];

  for (const field of LostAndFoundRequiredFields) {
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
