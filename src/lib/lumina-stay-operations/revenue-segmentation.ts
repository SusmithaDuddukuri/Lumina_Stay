 /**
  * Add accommodation revenue segmentation
  *
  * Standalone domain foundation for Lumina Stay.
  * This module does not configure UI, API, or database integration.
  */

export interface RevenueSegmentation {
  segmentName: string;
  revenueAmount: string;
  periodStart: string;
  periodEnd: string;
}

export const RevenueSegmentationRequiredFields = [
  'segmentName', 'revenueAmount', 'periodStart', 'periodEnd'
] as const;

export type RevenueSegmentationValidationResult = {
  valid: boolean;
  errors: string[];
};

/**
 * Checks that every required field is present and contains a non-empty string.
 */
export function validateRevenueSegmentation(
  value: Partial<RevenueSegmentation>
): RevenueSegmentationValidationResult {
  const errors: string[] = [];

  for (const field of RevenueSegmentationRequiredFields) {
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
