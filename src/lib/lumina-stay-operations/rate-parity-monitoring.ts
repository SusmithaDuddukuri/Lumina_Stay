 /**
  * Add rate parity monitoring records
  *
  * Standalone domain foundation for Lumina Stay.
  * This module does not configure UI, API, or database integration.
  */

export interface RateParityMonitoring {
  propertyId: string;
  channelName: string;
  observedRate: string;
  checkedAt: string;
}

export const RateParityMonitoringRequiredFields = [
  'propertyId', 'channelName', 'observedRate', 'checkedAt'
] as const;

export type RateParityMonitoringValidationResult = {
  valid: boolean;
  errors: string[];
};

/**
 * Checks that every required field is present and contains a non-empty string.
 */
export function validateRateParityMonitoring(
  value: Partial<RateParityMonitoring>
): RateParityMonitoringValidationResult {
  const errors: string[] = [];

  for (const field of RateParityMonitoringRequiredFields) {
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
