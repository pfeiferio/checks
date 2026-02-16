import {assertNumber, ValidationError} from "@pfeiferio/check-primitives";

export function checkMaxValue(value: unknown, maxValue: number): number {
  assertNumber(value)
  if (value > maxValue) {
    throw new ValidationError('number.maxValue', {
      max: maxValue,
    })
  }

  return value
}
