import { beforeEach, describe, expect, it, vi } from 'vitest'
import { deleteUser, updateReadingSpeed } from '#/http/users'
import { renderHookWithProviders, waitFor } from '#/test/test-utils'
import { useDeleteUser, useUpdateReadingSpeed } from './use-user'

vi.mock('#/http/users', () => ({
	updateReadingSpeed: vi.fn(),
	deleteUser: vi.fn(),
}))

describe('useUpdateReadingSpeed', () => {
	beforeEach(() => {
		vi.clearAllMocks()
	})

	it('passes the reading speed and succeeds', async () => {
		const user = { id: 'user-1', readingSpeed: 240 }
		const input = { readingSpeed: 240 }
		vi.mocked(updateReadingSpeed).mockResolvedValue(user as never)

		const { result } = renderHookWithProviders(() => useUpdateReadingSpeed())

		result.current.mutate(input)

		await waitFor(() => expect(result.current.isSuccess).toBe(true))
		expect(updateReadingSpeed).toHaveBeenCalledWith(input, expect.anything())
	})
})

describe('useDeleteUser', () => {
	beforeEach(() => {
		vi.clearAllMocks()
	})

	it('calls the delete request and succeeds', async () => {
		vi.mocked(deleteUser).mockResolvedValue(undefined as never)
		const { result } = renderHookWithProviders(() => useDeleteUser())

		result.current.mutate()

		await waitFor(() => expect(result.current.isSuccess).toBe(true))
		expect(deleteUser).toHaveBeenCalledTimes(1)
	})

	it('exposes the error when the deletion fails', async () => {
		vi.mocked(deleteUser).mockRejectedValue(new Error('delete failed'))
		const { result } = renderHookWithProviders(() => useDeleteUser())

		result.current.mutate()

		await waitFor(() => expect(result.current.isError).toBe(true))
	})
})
