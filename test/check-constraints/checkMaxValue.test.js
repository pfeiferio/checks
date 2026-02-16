import {strict as assert} from 'node:assert'
import {describe, it} from 'node:test'

import {checkMaxValue} from '../../dist/check-constraints/checkMaxValue.js'

describe('checkMaxValue', () => {

  describe('valid', () => {
    it('accepts value less than max', () => {
      assert.equal(checkMaxValue(5, 10), 5)
    })

    it('accepts value equal to max', () => {
      assert.equal(checkMaxValue(10, 10), 10)
    })

    it('accepts zero', () => {
      assert.equal(checkMaxValue(0, 10), 0)
    })

    it('accepts negative value', () => {
      assert.equal(checkMaxValue(-5, 0), -5)
    })

    it('accepts float', () => {
      assert.equal(checkMaxValue(1.5, 2.0), 1.5)
    })

    it('accepts float equal to max', () => {
      assert.equal(checkMaxValue(1.5, 1.5), 1.5)
    })
  })

  describe('invalid', () => {
    it('throws when value exceeds max', () => {
      assert.throws(
        () => checkMaxValue(11, 10),
        (err) => err.code === 'number.maxValue' && err.context.max === 10
      )
    })

    it('throws when value is one above max', () => {
      assert.throws(
        () => checkMaxValue(11, 10),
        (err) => err.code === 'number.maxValue'
      )
    })

    it('throws when negative value exceeds negative max', () => {
      assert.throws(
        () => checkMaxValue(-1, -5),
        (err) => err.code === 'number.maxValue' && err.context.max === -5
      )
    })

    it('throws when float exceeds max', () => {
      assert.throws(
        () => checkMaxValue(1.6, 1.5),
        (err) => err.code === 'number.maxValue'
      )
    })
  })

  describe('invalid type', () => {
    it('throws on string', () => {
      assert.throws(
        () => checkMaxValue('10', 10),
        (err) => err.code === 'number.expected'
      )
    })

    it('throws on null', () => {
      assert.throws(
        () => checkMaxValue(null, 10),
        (err) => err.code === 'number.expected'
      )
    })

    it('throws on undefined', () => {
      assert.throws(
        () => checkMaxValue(undefined, 10),
        (err) => err.code === 'number.expected'
      )
    })

    it('throws on array', () => {
      assert.throws(
        () => checkMaxValue([], 10),
        (err) => err.code === 'number.expected'
      )
    })
  })

})
