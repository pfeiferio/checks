import {Time} from '@pfeiferio/time'
import {ValidationError} from "@pfeiferio/check-primitives";
import {TEMPLATE_TIME, TEMPLATE_TIME_SHORT} from "../utils/utils.js";

export function checkTime(value: unknown, templates = [TEMPLATE_TIME_SHORT, TEMPLATE_TIME]): string {
  return checkTimeAsTime(value, templates).format('HH:mm:ss')
}

export function checkTimeAsTime(value: unknown, templates = [TEMPLATE_TIME_SHORT, TEMPLATE_TIME]): Time {
  if (typeof value !== 'string') {
    throw new ValidationError('time.expectedString')
  }

  let time: Time
  try {
    time = new Time(value)
  } catch {
    throw new ValidationError('time.invalidFormat')
  }

  const formatted = time.format('HH:mm:ss')
  const formattedShort = time.format('HH:mm')

  if (templates.includes(TEMPLATE_TIME_SHORT) && value === formattedShort) {
    return time
  }

  if (templates.includes(TEMPLATE_TIME) && value === formatted) {
    return time
  }

  throw new ValidationError('time.invalidFormat')
}
