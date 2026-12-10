 /**
  * Add booking source analytics
  *
  * Standalone domain foundation for Lumina Stay.
  * This module does not configure UI, API, or database integration.
  */

export interface BookingSourceAnalytics {
  sourceName: string;
  bookingCount: string;
  periodStart: string;
  periodEnd: string;
}

export const BookingSourceAnalyticsRequiredFields = [
  'sourceName', 'bookingCount', 'periodStart', 'periodEnd'
] as const;

export type BookingSourceAnalyticsValidationResult = {
  valid: boolean;
  errors: string[];
};

/**
 * Checks that every required field is present and contains a non-empty string.
 */
export function validateBookingSourceAnalytics(
  value: Partial<BookingSourceAnalytics>
): BookingSourceAnalyticsValidationResult {
  const errors: string[] = [];

  for (const field of BookingSourceAnalyticsRequiredFields) {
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
