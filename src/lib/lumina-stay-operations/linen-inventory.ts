 /**
  * Add linen inventory tracking
  *
  * Standalone domain foundation for Lumina Stay.
  * This module does not configure UI, API, or database integration.
  */

export interface LinenInventory {
  itemName: string;
  quantity: string;
  location: string;
  updatedAt: string;
}

export const LinenInventoryRequiredFields = [
  'itemName', 'quantity', 'location', 'updatedAt'
] as const;

export type LinenInventoryValidationResult = {
  valid: boolean;
  errors: string[];
};

/**
 * Checks that every required field is present and contains a non-empty string.
 */
export function validateLinenInventory(
  value: Partial<LinenInventory>
): LinenInventoryValidationResult {
  const errors: string[] = [];

  for (const field of LinenInventoryRequiredFields) {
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
