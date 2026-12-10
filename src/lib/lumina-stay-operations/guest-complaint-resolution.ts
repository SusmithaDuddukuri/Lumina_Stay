 /**
  * Add guest complaint resolution workflow
  *
  * Standalone domain foundation for Lumina Stay.
  * This module does not configure UI, API, or database integration.
  */

export interface GuestComplaintResolution {
  complaintId: string;
  assignedTo: string;
  resolutionStatus: string;
  resolvedAt: string;
}

export const GuestComplaintResolutionRequiredFields = [
  'complaintId', 'assignedTo', 'resolutionStatus', 'resolvedAt'
] as const;

export type GuestComplaintResolutionValidationResult = {
  valid: boolean;
  errors: string[];
};

/**
 * Checks that every required field is present and contains a non-empty string.
 */
export function validateGuestComplaintResolution(
  value: Partial<GuestComplaintResolution>
): GuestComplaintResolutionValidationResult {
  const errors: string[] = [];

  for (const field of GuestComplaintResolutionRequiredFields) {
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
