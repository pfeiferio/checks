import {ValidationError} from "@pfeiferio/check-primitives";

export function checkInArray<T>(
  value: T,
  pool: readonly T[]
): T {
  if (!Array.isArray(pool)) {
    throw new ValidationError('array.expected')
  }

  if (!pool.includes(value)) {
    const preview = pool.slice(0, 5)
    let allowedString = preview.join(', ')

    if (preview.length < pool.length) {
      allowedString += `... and ${pool.length - preview.length} more`
    }

    throw new ValidationError('value.notAllowed', {
      allowed: allowedString
    })
  }

  return value
}
