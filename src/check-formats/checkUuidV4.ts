import {ValidationError} from "@pfeiferio/check-primitives";

const UUID_V4_REGEX =
  /^[a-f0-9]{8}-[a-f0-9]{4}-([a-f0-9])[a-f0-9]{3}-([a-f0-9])[a-f0-9]{3}-[a-f0-9]{12}$/

export function checkUuidV4(value: unknown): string {
  if (typeof value !== 'string') {
    throw new ValidationError('uuid.expected')
  }

  const normalized = value.toLowerCase()
  const matches = normalized.match(UUID_V4_REGEX)

  if (!matches) {
    throw new ValidationError('uuid.invalidFormat')
  }

  if (matches[1] !== '4') {
    throw new ValidationError('uuid.invalidVersion', {expected: 4})
  }

  if (!['8', '9', 'a', 'b'].includes(matches[2]!)) {
    throw new ValidationError('uuid.invalidVariant')
  }

  return normalized
}
