import { describe, expect, it } from 'vitest'
import { formatPace } from './format-pace'

describe('formatPace', () => {
	it.each([
		[60, '1 min'],
		[120, '2 min'],
		[300, '5 min'],
	])('formats %i seconds as whole minutes', (seconds, expected) => {
		expect(formatPace(seconds)).toBe(expected)
	})

	it.each([
		[61, '1 min 1 sec'],
		[90, '1 min 30 sec'],
		[185, '3 min 5 sec'],
	])('formats %i seconds as minutes and seconds', (seconds, expected) => {
		expect(formatPace(seconds)).toBe(expected)
	})

	it('does not pad the seconds', () => {
		expect(formatPace(65)).toBe('1 min 5 sec')
	})

	it('formats less than a minute as zero minutes', () => {
		expect(formatPace(45)).toBe('0 min 45 sec')
	})

	it('formats zero seconds', () => {
		expect(formatPace(0)).toBe('0 min')
	})
})
