 /**
  * Add room maintenance work orders
  *
  * Standalone domain foundation for Lumina Stay.
  * This module does not configure UI, API, or database integration.
  */

export interface MaintenanceWorkOrders {
  roomId: string;
  issueType: string;
  priority: string;
  reportedAt: string;
}

export const MaintenanceWorkOrdersRequiredFields = [
  'roomId', 'issueType', 'priority', 'reportedAt'
] as const;

export type MaintenanceWorkOrdersValidationResult = {
  valid: boolean;
  errors: string[];
};

/**
 * Checks that every required field is present and contains a non-empty string.
 */
export function validateMaintenanceWorkOrders(
  value: Partial<MaintenanceWorkOrders>
): MaintenanceWorkOrdersValidationResult {
  const errors: string[] = [];

  for (const field of MaintenanceWorkOrdersRequiredFields) {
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
