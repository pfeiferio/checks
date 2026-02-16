import {assertString, ValidationError} from '@pfeiferio/check-primitives'

/**
 * Checks the minimum length of a string
 */
export function checkMaxLength(value: unknown, maxLength: number): string {
  assertString(value)
  if (value.length > maxLength) {
    throw new ValidationError('string.maxLength', {max: maxLength})
  }
  return value
}
