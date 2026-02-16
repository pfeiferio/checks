import {Time} from '@pfeiferio/time'
import {ValidationError} from '@pfeiferio/check-primitives'
import {TEMPLATE_DURATION, TEMPLATE_DURATION_SHORT} from '../utils/utils.js'

/**
 * Validates a duration string.
 * @returns duration in seconds
 */
export const checkDuration = (
  value: unknown,
  templates: string[] = [TEMPLATE_DURATION_SHORT, TEMPLATE_DURATION]
): number => {
  if (typeof value !== 'string') {
    throw new ValidationError('duration.expectedString')
  }

  let time: Time
  try {
    time = new Time(value, {mode: 'duration'})
  } catch {
    throw new ValidationError('duration.invalidFormat')
  }

  const formatted = time.format('HH:mm:ss')
  const formattedShort = time.format('HH:mm')

  if (templates.includes(TEMPLATE_DURATION_SHORT) && value === formattedShort) {
    return time.toSeconds()
  }

  if (templates.includes(TEMPLATE_DURATION) && value === formatted) {
    return time.toSeconds()
  }

  throw new ValidationError('duration.invalidFormat')
}
