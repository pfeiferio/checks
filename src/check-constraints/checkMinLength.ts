import {assertString, ValidationError} from '@pfeiferio/check-primitives'

/**
 * Checks the minimum length of a string
 */
export function checkMinLength(value: unknown, minLength: number): string {
  assertString(value)
  if (value.length < minLength) {
    throw new ValidationError('string.minLength', {min: minLength})
  }
  return value
}
