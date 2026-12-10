 /**
  * Add guest room move history
  *
  * Standalone domain foundation for Lumina Stay.
  * This module does not configure UI, API, or database integration.
  */

export interface RoomMoveHistory {
  bookingId: string;
  fromRoomId: string;
  toRoomId: string;
  movedAt: string;
}

export const RoomMoveHistoryRequiredFields = [
  'bookingId', 'fromRoomId', 'toRoomId', 'movedAt'
] as const;

export type RoomMoveHistoryValidationResult = {
  valid: boolean;
  errors: string[];
};

/**
 * Checks that every required field is present and contains a non-empty string.
 */
export function validateRoomMoveHistory(
  value: Partial<RoomMoveHistory>
): RoomMoveHistoryValidationResult {
  const errors: string[] = [];

  for (const field of RoomMoveHistoryRequiredFields) {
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
