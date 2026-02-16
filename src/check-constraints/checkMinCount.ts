import {assertArray, ValidationError} from '@pfeiferio/check-primitives'

export function checkMinCount<T>(
  array: unknown,
  minCount: number
): T[] {
  assertArray(array)
  if (array.length < minCount) {
    throw new ValidationError('array.minCount', {min: minCount})
  }
  return array as T[]
}
