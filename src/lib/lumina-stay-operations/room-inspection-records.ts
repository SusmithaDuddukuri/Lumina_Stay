 /**
  * Add room inspection records
  *
  * Standalone domain foundation for Lumina Stay.
  * This module does not configure UI, API, or database integration.
  */

export interface RoomInspectionRecords {
  roomId: string;
  inspectorId: string;
  inspectionDate: string;
  result: string;
}

export const RoomInspectionRecordsRequiredFields = [
  'roomId', 'inspectorId', 'inspectionDate', 'result'
] as const;

export type RoomInspectionRecordsValidationResult = {
  valid: boolean;
  errors: string[];
};

/**
 * Checks that every required field is present and contains a non-empty string.
 */
export function validateRoomInspectionRecords(
  value: Partial<RoomInspectionRecords>
): RoomInspectionRecordsValidationResult {
  const errors: string[] = [];

  for (const field of RoomInspectionRecordsRequiredFields) {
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
