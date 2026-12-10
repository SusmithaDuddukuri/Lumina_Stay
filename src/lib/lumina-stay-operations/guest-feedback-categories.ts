 /**
  * Add categorized guest feedback
  *
  * Standalone domain foundation for Lumina Stay.
  * This module does not configure UI, API, or database integration.
  */

export interface GuestFeedbackCategories {
  guestId: string;
  category: string;
  rating: string;
  submittedAt: string;
}

export const GuestFeedbackCategoriesRequiredFields = [
  'guestId', 'category', 'rating', 'submittedAt'
] as const;

export type GuestFeedbackCategoriesValidationResult = {
  valid: boolean;
  errors: string[];
};

/**
 * Checks that every required field is present and contains a non-empty string.
 */
export function validateGuestFeedbackCategories(
  value: Partial<GuestFeedbackCategories>
): GuestFeedbackCategoriesValidationResult {
  const errors: string[] = [];

  for (const field of GuestFeedbackCategoriesRequiredFields) {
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
