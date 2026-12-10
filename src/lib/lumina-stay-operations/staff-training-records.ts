 /**
  * Add hospitality staff training records
  *
  * Standalone domain foundation for Lumina Stay.
  * This module does not configure UI, API, or database integration.
  */

export interface StaffTrainingRecords {
  staffId: string;
  trainingName: string;
  completedAt: string;
  expiryDate: string;
}

export const StaffTrainingRecordsRequiredFields = [
  'staffId', 'trainingName', 'completedAt', 'expiryDate'
] as const;

export type StaffTrainingRecordsValidationResult = {
  valid: boolean;
  errors: string[];
};

/**
 * Checks that every required field is present and contains a non-empty string.
 */
export function validateStaffTrainingRecords(
  value: Partial<StaffTrainingRecords>
): StaffTrainingRecordsValidationResult {
  const errors: string[] = [];

  for (const field of StaffTrainingRecordsRequiredFields) {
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
