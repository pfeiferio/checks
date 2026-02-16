import {ValidationError} from "@pfeiferio/check-primitives";
import {TEMPLATE_TIME, TEMPLATE_TIME_SHORT} from "../utils/utils.js";
import {checkTimeAsTime} from "../check-formats/checkTime.js";

export const checkTimeLt = (
  value: unknown,
  compareTime: string,
  templates: string[] = [TEMPLATE_TIME_SHORT, TEMPLATE_TIME]
): string => {
  const time = checkTimeAsTime(value, templates)
  const compare = checkTimeAsTime(compareTime)

  if (!time.isBefore(compare)) {
    throw new ValidationError('time.ltFailed')
  }

  return time.format('HH:mm:ss')
}
