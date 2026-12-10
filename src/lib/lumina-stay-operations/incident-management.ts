 /**
  * Add property incident management records
  *
  * Standalone domain foundation for Lumina Stay.
  * This module does not configure UI, API, or database integration.
  */

export interface IncidentManagement {
  incidentType: string;
  location: string;
  reportedBy: string;
  reportedAt: string;
}

export const IncidentManagementRequiredFields = [
  'incidentType', 'location', 'reportedBy', 'reportedAt'
] as const;

export type IncidentManagementValidationResult = {
  valid: boolean;
  errors: string[];
};

/**
 * Checks that every required field is present and contains a non-empty string.
 */
export function validateIncidentManagement(
  value: Partial<IncidentManagement>
): IncidentManagementValidationResult {
  const errors: string[] = [];

  for (const field of IncidentManagementRequiredFields) {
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
