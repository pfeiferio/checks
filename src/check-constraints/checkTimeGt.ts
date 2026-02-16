import {ValidationError} from "@pfeiferio/check-primitives";
import {TEMPLATE_TIME, TEMPLATE_TIME_SHORT} from "../utils/utils.js";
import {checkTimeAsTime} from "../check-formats/checkTime.js";

export const checkTimeGt = (
  value: unknown,
  compareTime: string,
  templates: string[] = [TEMPLATE_TIME_SHORT, TEMPLATE_TIME]
): string => {
  const time = checkTimeAsTime(value, templates)
  const compare = checkTimeAsTime(compareTime)

  if (!time.isAfter(compare)) {
    throw new ValidationError('time.gtFailed')
  }

  return time.format('HH:mm:ss')
}
