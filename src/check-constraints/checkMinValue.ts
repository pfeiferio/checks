import {assertNumber, ValidationError} from "@pfeiferio/check-primitives";

export function checkMinValue(value: unknown, minValue: number): number {
  assertNumber(value)
  if (value < minValue) {
    throw new ValidationError('number.minValue', {
      min: minValue,
    })
  }

  return value
}
