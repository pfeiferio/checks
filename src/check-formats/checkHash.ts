import {ValidationError} from "@pfeiferio/check-primitives";

const HASH_REGEX = /^[0-9a-f]+$/i

export function checkHash(
  value: unknown,
  length?: number
): string {
  if (typeof value !== 'string') {
    throw new ValidationError('hash.expected')
  }

  if (!HASH_REGEX.test(value)) {
    throw new ValidationError('hash.invalidFormat')
  }

  if (length != null && value.length !== length) {
    throw new ValidationError('hash.invalidLength', {expected: length})
  }

  return value.toLowerCase()
}

export function checkHashMd5(value: unknown): string {
  return checkHash(value, 32)
}

export function checkHashSha1(value: unknown): string {
  return checkHash(value, 40)
}

export function checkHashSha256(value: unknown): string {
  return checkHash(value, 64)
}
