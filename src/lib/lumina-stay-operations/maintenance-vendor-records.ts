 /**
  * Add maintenance vendor records
  *
  * Standalone domain foundation for Lumina Stay.
  * This module does not configure UI, API, or database integration.
  */

export interface MaintenanceVendorRecords {
  vendorName: string;
  serviceType: string;
  contactEmail: string;
  status: string;
}

export const MaintenanceVendorRecordsRequiredFields = [
  'vendorName', 'serviceType', 'contactEmail', 'status'
] as const;

export type MaintenanceVendorRecordsValidationResult = {
  valid: boolean;
  errors: string[];
};

/**
 * Checks that every required field is present and contains a non-empty string.
 */
export function validateMaintenanceVendorRecords(
  value: Partial<MaintenanceVendorRecords>
): MaintenanceVendorRecordsValidationResult {
  const errors: string[] = [];

  for (const field of MaintenanceVendorRecordsRequiredFields) {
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
