import {checkDate} from '../check-formats/checkDate.js'
import {checkDuration} from '../check-formats/checkDuration.js'
import {checkEmail} from '../check-formats/checkEmail.js'
import {checkHash, checkHashMd5, checkHashSha1, checkHashSha256} from '../check-formats/checkHash.js'
import {checkIpV4} from '../check-formats/checkIpV4.js'
import {checkTime} from '../check-formats/checkTime.js'
import {checkUrl, checkUrlRaw} from '../check-formats/checkUrl.js'
import {checkUuidV4} from '../check-formats/checkUuidV4.js'
import {checkMaxCount} from '../check-constraints/checkMaxCount.js'
import {checkMaxLength} from '../check-constraints/checkMaxLength.js'
import {checkMaxValue} from '../check-constraints/checkMaxValue.js'
import {checkMinCount} from '../check-constraints/checkMinCount.js'
import {checkMinLength} from '../check-constraints/checkMinLength.js'
import {checkMinValue} from '../check-constraints/checkMinValue.js'
import {checkInArray} from "../check-constraints/checkInArray.js";

// check-formats asserts

export function assertDate(value: unknown): asserts value is string {
  checkDate(value)
}

export function assertDuration(value: unknown): asserts value is string {
  checkDuration(value)
}

export function assertEmail(value: unknown): asserts value is string {
  checkEmail(value)
}

export function assertHash(value: unknown, length?: number): asserts value is string {
  checkHash(value, length)
}

export function assertHashMd5(value: unknown): asserts value is string {
  checkHashMd5(value)
}

export function assertHashSha1(value: unknown): asserts value is string {
  checkHashSha1(value)
}

export function assertHashSha256(value: unknown): asserts value is string {
  checkHashSha256(value)
}

export function assertIpV4(value: unknown): asserts value is string {
  checkIpV4(value)
}

export function assertTime(value: unknown): asserts value is string {
  checkTime(value)
}

export function assertUrl(value: unknown): asserts value is string {
  checkUrl(value)
}

export function assertUrlRaw(value: unknown, allowedProtocols?: string[]): asserts value is string {
  checkUrlRaw(value, allowedProtocols)
}

export function assertUuidV4(value: unknown): asserts value is string {
  checkUuidV4(value)
}

// check-constraints asserts

export function assertMaxCount<T>(array: unknown, maxCount: number): asserts array is T[] {
  checkMaxCount(array, maxCount)
}

export function assertMaxLength(value: unknown, maxLength: number): asserts value is string {
  checkMaxLength(value, maxLength)
}

export function assertMaxValue(value: unknown, maxValue: number): asserts value is number {
  checkMaxValue(value, maxValue)
}

export function assertMinCount<T>(array: unknown, minCount: number): asserts array is T[] {
  checkMinCount(array, minCount)
}

export function assertMinLength(value: unknown, minLength: number): asserts value is string {
  checkMinLength(value, minLength)
}

export function assertMinValue(value: unknown, minValue: number): asserts value is number {
  checkMinValue(value, minValue)
}

export function assertInArray<T>(value: T, pool: readonly T[]): asserts value is T {
  checkInArray(value, pool)
}
