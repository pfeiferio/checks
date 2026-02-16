import {assertArray, ValidationError} from '@pfeiferio/check-primitives'

export function checkMaxCount<T>(
  array: unknown,
  maxCount: number
): T[] {
  assertArray(array)
  if (array.length > maxCount) {
    throw new ValidationError('array.maxCount', {max: maxCount})
  }
  return array as T[]
}
