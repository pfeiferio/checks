import {assertString, ValidationError} from "@pfeiferio/check-primitives";

const EMAIL_REGEX =
  /^[-!#$%&'*+\/0-9=?A-Z^_a-z`{|}~](\.?[-!#$%&'*+\/0-9=?A-Z^_a-z`{|}~])*@[a-zA-Z0-9](-*\.?[a-zA-Z0-9])*\.[a-zA-Z](-?[a-zA-Z0-9])+$/i

const MIN_LENGTH = 6
const MAX_LENGTH = 255

// ASCII EMAIL! NICHT RFC 6531
export function checkEmail(value: unknown): string {

  assertString(value)

  if (value.length < MIN_LENGTH || value.length > MAX_LENGTH) {
    throw new ValidationError('email.length', {min: MIN_LENGTH, max: MAX_LENGTH})
  }

  if (!EMAIL_REGEX.test(value)) {
    throw new ValidationError('email.invalidFormat')
  }

  const parts = value.split('@')
  const [localPart, domain] = parts

  if (localPart!.length > 64) {
    throw new ValidationError('email.localPartTooLong', {max: 64})
  }

  const domainParts = domain!.split('.')
  for (const part of domainParts) {

    if (part.length > 63) {
      throw new ValidationError('email.domainPartTooLong', {max: 63})
    }
  }

  return value
}
