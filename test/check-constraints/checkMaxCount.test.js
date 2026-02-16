import {strict as assert} from 'node:assert'
import {describe, it} from 'node:test'

import {checkMaxCount} from '../../dist/check-constraints/checkMaxCount.js'

describe('checkMaxCount', () => {

  describe('valid', () => {
    it('accepts empty array', () => {
      assert.deepEqual(checkMaxCount([], 3), [])
    })

    it('accepts array with fewer elements than max', () => {
      assert.deepEqual(checkMaxCount([1, 2], 3), [1, 2])
    })

    it('accepts array with exactly max elements', () => {
      assert.deepEqual(checkMaxCount([1, 2, 3], 3), [1, 2, 3])
    })

    it('accepts array of strings', () => {
      assert.deepEqual(checkMaxCount(['a', 'b'], 3), ['a', 'b'])
    })

    it('accepts array of objects', () => {
      const arr = [{id: 1}, {id: 2}]
      assert.deepEqual(checkMaxCount(arr, 3), arr)
    })

    it('accepts maxCount of 0 with empty array', () => {
      assert.deepEqual(checkMaxCount([], 0), [])
    })
  })

  describe('invalid', () => {
    it('throws when array exceeds maxCount', () => {
      assert.throws(
        () => checkMaxCount([1, 2, 3, 4], 3),
        (err) => err.code === 'array.maxCount' && err.context.max === 3
      )
    })

    it('throws when array has one too many elements', () => {
      assert.throws(
        () => checkMaxCount([1, 2, 3, 4], 3),
        (err) => err.code === 'array.maxCount'
      )
    })

    it('throws when maxCount is 0 and array is not empty', () => {
      assert.throws(
        () => checkMaxCount([1], 0),
        (err) => err.code === 'array.maxCount' && err.context.max === 0
      )
    })
  })

  describe('invalid type', () => {
    it('throws on string', () => {
      assert.throws(
        () => checkMaxCount('foo', 3),
        (err) => err.code === 'array.expected'
      )
    })

    it('throws on number', () => {
      assert.throws(
        () => checkMaxCount(123, 3),
        (err) => err.code === 'array.expected'
      )
    })

    it('throws on null', () => {
      assert.throws(
        () => checkMaxCount(null, 3),
        (err) => err.code === 'array.expected'
      )
    })

    it('throws on object', () => {
      assert.throws(
        () => checkMaxCount({}, 3),
        (err) => err.code === 'array.expected'
      )
    })
  })

})
