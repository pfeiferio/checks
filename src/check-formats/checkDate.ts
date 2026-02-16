import {assertString, ValidationError} from "@pfeiferio/check-primitives";
import {TEMPLATE_DATE, TEMPLATE_DATE_TIME, TEMPLATE_DATE_TIME_SHORT} from "../utils/utils.js";

export function checkDate(
  value: unknown,
  templates = [
    TEMPLATE_DATE,
    TEMPLATE_DATE_TIME_SHORT,
    TEMPLATE_DATE_TIME
  ]
): string {

  assertString(value)

  const dateTimeParts = value.split(' ')
  if (dateTimeParts.length > 2) {
    throw new ValidationError('date.invalidFormat', {templates})
  }

  const [datePart, timePart] = dateTimeParts
  const dateParts = datePart!.split('-')


  if (dateParts.length !== 3) {
    throw new ValidationError('date.invalidFormat', {templates})
  }

  const [yyyy, mm, dd] = dateParts.map(Number)

  if (isNaN(yyyy!) || isNaN(mm!) || isNaN(dd!)) {
    throw new ValidationError('date.invalidFormat', {templates})
  }

  const [parsedHh = 0, parsedMi = 0, parsedSs = 0] = (timePart ?? '').split(':').map(Number)

  if (isNaN(parsedHh) || isNaN(parsedMi) || isNaN(parsedSs)) {
    throw new ValidationError('date.invalidFormat', {templates})
  }

  const date = new Date(yyyy!, mm! - 1, dd!, parsedHh, parsedMi, parsedSs)

  const y = date.getFullYear().toString().padStart(4, '0')
  const mo = (date.getMonth() + 1).toString().padStart(2, '0')
  const d = date.getDate().toString().padStart(2, '0')
  const hh = date.getHours().toString().padStart(2, '0')
  const mi = date.getMinutes().toString().padStart(2, '0')
  const ss = date.getSeconds().toString().padStart(2, '0')

  if (templates.includes(TEMPLATE_DATE) && value === `${y}-${mo}-${d}`) {
    return `${y}-${mo}-${d} 00:00:00`
  }

  if (templates.includes(TEMPLATE_DATE_TIME_SHORT) && value === `${y}-${mo}-${d} ${hh}:${mi}`) {
    return `${y}-${mo}-${d} ${hh}:${mi}:00`
  }

  if (templates.includes(TEMPLATE_DATE_TIME) && value === `${y}-${mo}-${d} ${hh}:${mi}:${ss}`) {
    return `${y}-${mo}-${d} ${hh}:${mi}:${ss}`
  }

  throw new ValidationError('date.invalidFormat', {templates})
}
