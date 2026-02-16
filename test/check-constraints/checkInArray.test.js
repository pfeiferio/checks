import {strict as assert} from 'node:assert'
import {describe, it} from 'node:test'

import {checkInArray} from '../../dist/check-constraints/checkInArray.js'

describe('checkInArray', () => {

  describe('valid', () => {
    it('accepts value in string array', () => {
      assert.equal(checkInArray('foo', ['foo', 'bar', 'baz']), 'foo')
    })

    it('accepts value in number array', () => {
      assert.equal(checkInArray(2, [1, 2, 3]), 2)
    })

    it('accepts value in single element array', () => {
      assert.equal(checkInArray('only', ['only']), 'only')
    })

    it('accepts value in readonly array', () => {
      const pool = ['a', 'b', 'c']
      assert.equal(checkInArray('a', pool), 'a')
    })

    it('accepts last element in array', () => {
      assert.equal(checkInArray('c', ['a', 'b', 'c']), 'c')
    })
  })

  describe('invalid', () => {
    it('throws when value not in array', () => {
      assert.throws(
        () => checkInArray('x', ['foo', 'bar', 'baz']),
        (err) => err.code === 'value.notAllowed'
      )
    })

    it('throws when array is empty', () => {
      assert.throws(
        () => checkInArray('foo', []),
        (err) => err.code === 'value.notAllowed'
      )
    })

    it('includes preview of allowed values in error context', () => {
      assert.throws(
        () => checkInArray('x', ['a', 'b', 'c']),
        (err) => err.code === 'value.notAllowed' && typeof err.context.allowed === 'string'
      )
    })

    it('truncates preview when pool has more than 5 elements', () => {
      assert.throws(
        () => checkInArray('x', ['a', 'b', 'c', 'd', 'e', 'f', 'g']),
        (err) => err.context.allowed.includes('and 2 more')
      )
    })

    it('does not truncate preview when pool has exactly 5 elements', () => {
      assert.throws(
        () => checkInArray('x', ['a', 'b', 'c', 'd', 'e']),
        (err) => !err.context.allowed.includes('more')
      )
    })
  })

  describe('invalid pool', () => {
    it('throws when pool is not an array', () => {
      assert.throws(
        () => checkInArray('foo', 'bar'),
        (err) => err.code === 'array.expected'
      )
    })

    it('throws when pool is null', () => {
      assert.throws(
        () => checkInArray('foo', null),
        (err) => err.code === 'array.expected'
      )
    })
  })

})
