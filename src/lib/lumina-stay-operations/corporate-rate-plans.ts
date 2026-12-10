 /**
  * Add corporate accommodation rate plans
  *
  * Standalone domain foundation for Lumina Stay.
  * This module does not configure UI, API, or database integration.
  */

export interface CorporateRatePlans {
  companyId: string;
  ratePlanName: string;
  discountPercent: string;
  validUntil: string;
}

export const CorporateRatePlansRequiredFields = [
  'companyId', 'ratePlanName', 'discountPercent', 'validUntil'
] as const;

export type CorporateRatePlansValidationResult = {
  valid: boolean;
  errors: string[];
};

/**
 * Checks that every required field is present and contains a non-empty string.
 */
export function validateCorporateRatePlans(
  value: Partial<CorporateRatePlans>
): CorporateRatePlansValidationResult {
  const errors: string[] = [];

  for (const field of CorporateRatePlansRequiredFields) {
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
