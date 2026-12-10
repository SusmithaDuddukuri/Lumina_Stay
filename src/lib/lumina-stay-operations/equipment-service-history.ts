 /**
  * Add property equipment service history
  *
  * Standalone domain foundation for Lumina Stay.
  * This module does not configure UI, API, or database integration.
  */

export interface EquipmentServiceHistory {
  equipmentId: string;
  serviceType: string;
  servicedAt: string;
  nextServiceAt: string;
}

export const EquipmentServiceHistoryRequiredFields = [
  'equipmentId', 'serviceType', 'servicedAt', 'nextServiceAt'
] as const;

export type EquipmentServiceHistoryValidationResult = {
  valid: boolean;
  errors: string[];
};

/**
 * Checks that every required field is present and contains a non-empty string.
 */
export function validateEquipmentServiceHistory(
  value: Partial<EquipmentServiceHistory>
): EquipmentServiceHistoryValidationResult {
  const errors: string[] = [];

  for (const field of EquipmentServiceHistoryRequiredFields) {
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
