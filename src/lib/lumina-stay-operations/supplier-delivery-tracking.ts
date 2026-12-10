 /**
  * Add supplier delivery tracking
  *
  * Standalone domain foundation for Lumina Stay.
  * This module does not configure UI, API, or database integration.
  */

export interface SupplierDeliveryTracking {
  supplierId: string;
  orderReference: string;
  expectedAt: string;
  deliveryStatus: string;
}

export const SupplierDeliveryTrackingRequiredFields = [
  'supplierId', 'orderReference', 'expectedAt', 'deliveryStatus'
] as const;

export type SupplierDeliveryTrackingValidationResult = {
  valid: boolean;
  errors: string[];
};

/**
 * Checks that every required field is present and contains a non-empty string.
 */
export function validateSupplierDeliveryTracking(
  value: Partial<SupplierDeliveryTracking>
): SupplierDeliveryTrackingValidationResult {
  const errors: string[] = [];

  for (const field of SupplierDeliveryTrackingRequiredFields) {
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
