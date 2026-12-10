 /**
  * Add hospitality operational audit events
  *
  * Standalone domain foundation for Lumina Stay.
  * This module does not configure UI, API, or database integration.
  */

export interface OperationalAuditEvents {
  actorId: string;
  action: string;
  entityType: string;
  occurredAt: string;
}

export const OperationalAuditEventsRequiredFields = [
  'actorId', 'action', 'entityType', 'occurredAt'
] as const;

export type OperationalAuditEventsValidationResult = {
  valid: boolean;
  errors: string[];
};

/**
 * Checks that every required field is present and contains a non-empty string.
 */
export function validateOperationalAuditEvents(
  value: Partial<OperationalAuditEvents>
): OperationalAuditEventsValidationResult {
  const errors: string[] = [];

  for (const field of OperationalAuditEventsRequiredFields) {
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
