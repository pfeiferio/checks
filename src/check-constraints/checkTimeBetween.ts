import {checkTimeAsTime} from "../check-formats/checkTime.js";
import {TEMPLATE_TIME, TEMPLATE_TIME_SHORT} from "../utils/utils.js";
import {ValidationError} from "@pfeiferio/check-primitives";

/**
 * @param value
 * @param min - minimum time
 * @param max - maximum time
 * @param templates
 * @param inclusive - if true, min and max are included (default: true)
 * @return {string} hh:mm:ss
 */
export const checkTimeBetween = (
  value: unknown,
  min: string,
  max: string,
  templates: string[] = [TEMPLATE_TIME_SHORT, TEMPLATE_TIME],
  inclusive: boolean = true
): string => {

  const validatedTime = checkTimeAsTime(value, templates)
  const timeBefore = checkTimeAsTime(min)
  const timeAfter = checkTimeAsTime(max)

  if (!validatedTime.isBetween(timeBefore, timeAfter, inclusive)) {
    throw new ValidationError('time.outOfRange')
  }

  return validatedTime.format('HH:mm:ss')
}
