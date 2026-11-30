import { beforeEach, describe, expect, it, vi } from 'vitest'
import { httpClient } from './client'
import { deleteUser, updateReadingSpeed } from './users'

vi.mock('./client', () => ({
	httpClient: {
		patch: vi.fn(),
		delete: vi.fn(),
	},
}))

describe('users http', () => {
	beforeEach(() => {
		vi.clearAllMocks()
	})

	it('patches the reading speed and returns the updated user', async () => {
		const user = { id: 'user-1', readingSpeed: 240 }
		vi.mocked(httpClient.patch).mockResolvedValue(user as never)

		await expect(updateReadingSpeed({ readingSpeed: 240 })).resolves.toEqual(
			user,
		)
		expect(httpClient.patch).toHaveBeenCalledWith('/users/reading-speed', {
			readingSpeed: 240,
		})
	})

	it('deletes the authenticated account', async () => {
		vi.mocked(httpClient.delete).mockResolvedValue(undefined as never)

		await expect(deleteUser()).resolves.toBeUndefined()
		expect(httpClient.delete).toHaveBeenCalledWith('/users/me')
	})
})
