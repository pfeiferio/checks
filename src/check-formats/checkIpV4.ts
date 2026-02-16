import {assertString, ValidationError} from "@pfeiferio/check-primitives";

export function checkIpV4(value: unknown): string {

  assertString(value)

  const parts = value.split('.')
  if (parts.length !== 4) {
    throw new ValidationError('ipv4.invalidFormat')
  }

  for (const part of parts) {
    // no empty, no non-digits
    if (!/^\d+$/.test(part)) {
      throw new ValidationError('ipv4.invalidFormat')
    }

    const num = Number(part)

    if (num < 0 || num > 255) {
      throw new ValidationError('ipv4.invalidValue')
    }

    if (part.length > 1 && part.startsWith('0')) {
      throw new ValidationError('ipv4.invalidFormat')
    }
  }

  return value
}
