import {strict as assert} from 'node:assert'
import {describe, it} from 'node:test'

import {checkMaxLength} from '../../dist/check-constraints/checkMaxLength.js'

describe('checkMaxLength', () => {

  describe('valid', () => {
    it('accepts empty string', () => {
      assert.equal(checkMaxLength('', 3), '')
    })

    it('accepts string shorter than max', () => {
      assert.equal(checkMaxLength('ab', 3), 'ab')
    })

    it('accepts string with exactly max length', () => {
      assert.equal(checkMaxLength('abc', 3), 'abc')
    })

    it('accepts maxLength of 0 with empty string', () => {
      assert.equal(checkMaxLength('', 0), '')
    })
  })

  describe('invalid', () => {
    it('throws when string exceeds maxLength', () => {
      assert.throws(
        () => checkMaxLength('abcd', 3),
        (err) => err.code === 'string.maxLength' && err.context.max === 3
      )
    })

    it('throws when string is one character too long', () => {
      assert.throws(
        () => checkMaxLength('abcd', 3),
        (err) => err.code === 'string.maxLength'
      )
    })

    it('throws when maxLength is 0 and string is not empty', () => {
      assert.throws(
        () => checkMaxLength('a', 0),
        (err) => err.code === 'string.maxLength' && err.context.max === 0
      )
    })
  })

  describe('invalid type', () => {
    it('throws on number', () => {
      assert.throws(
        () => checkMaxLength(123, 3),
        (err) => err.code === 'string.expected'
      )
    })

    it('throws on null', () => {
      assert.throws(
        () => checkMaxLength(null, 3),
        (err) => err.code === 'string.expected'
      )
    })

    it('throws on undefined', () => {
      assert.throws(
        () => checkMaxLength(undefined, 3),
        (err) => err.code === 'string.expected'
      )
    })

    it('throws on array', () => {
      assert.throws(
        () => checkMaxLength([], 3),
        (err) => err.code === 'string.expected'
      )
    })
  })
})
