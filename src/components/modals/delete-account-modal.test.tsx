import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { useDeleteUser } from '#/hooks/use-user'
import { render, screen } from '#/test/test-utils'
import { DeleteAccountModal } from './delete-account-modal'

const deleteAccount = vi.fn()
const assign = vi.fn()

vi.mock('#/hooks/use-user', () => ({
	useDeleteUser: vi.fn(),
}))

function mockDeleteUser(
	state: { isPending?: boolean; isSuccess?: boolean } = {},
) {
	vi.mocked(useDeleteUser).mockReturnValue({
		mutate: deleteAccount,
		isPending: false,
		isSuccess: false,
		...state,
	} as never)
}

function renderModal(onOpenChange = vi.fn()) {
	render(<DeleteAccountModal open onOpenChange={onOpenChange} />)
	return {
		onOpenChange,
		input: screen.getByRole('textbox', { name: /type delete to confirm/i }),
	}
}

describe('DeleteAccountModal', () => {
	beforeEach(() => {
		vi.resetAllMocks()
		mockDeleteUser()
		vi.stubGlobal('location', { assign })
	})

	afterEach(() => {
		vi.unstubAllGlobals()
	})

	it('lists what will be deleted and starts with the action disabled', () => {
		const { input } = renderModal()

		expect(screen.getByRole('dialog')).toHaveAccessibleName(
			'Delete your account?',
		)
		expect(screen.getByText(/your reading goals/i)).toBeInTheDocument()
		expect(input).toHaveValue('')
		expect(
			screen.getByRole('button', { name: 'Delete account' }),
		).toBeDisabled()
	})

	it('enables the action only when DELETE is typed exactly', async () => {
		const user = userEvent.setup()
		const { input } = renderModal()
		const button = screen.getByRole('button', { name: 'Delete account' })

		await user.type(input, 'delete')
		expect(button).toBeDisabled()

		await user.clear(input)
		await user.type(input, 'DELETE')
		expect(button).toBeEnabled()
	})

	it('ignores whitespace around the confirmation word', async () => {
		const user = userEvent.setup()
		const { input } = renderModal()

		await user.type(input, '  DELETE  ')

		expect(screen.getByRole('button', { name: 'Delete account' })).toBeEnabled()
	})

	it('deletes the account and reloads on the landing page', async () => {
		const user = userEvent.setup()
		deleteAccount.mockImplementation((_input, options) => options.onSuccess())
		const { input } = renderModal()

		await user.type(input, 'DELETE')
		await user.click(screen.getByRole('button', { name: 'Delete account' }))

		expect(deleteAccount).toHaveBeenCalledWith(
			undefined,
			expect.objectContaining({ onSuccess: expect.any(Function) }),
		)
		expect(assign).toHaveBeenCalledWith('/')
	})

	it('submits with Enter once the confirmation matches', async () => {
		const user = userEvent.setup()
		const { input } = renderModal()

		await user.type(input, 'DELETE{Enter}')

		expect(deleteAccount).toHaveBeenCalledTimes(1)
	})

	it('does not delete when the confirmation does not match', async () => {
		const user = userEvent.setup()
		const { input } = renderModal()

		await user.type(input, 'nope{Enter}')

		expect(deleteAccount).not.toHaveBeenCalled()
		expect(assign).not.toHaveBeenCalled()
	})

	it('stays on the page when the deletion fails', async () => {
		const user = userEvent.setup()
		const { input } = renderModal()

		await user.type(input, 'DELETE')
		await user.click(screen.getByRole('button', { name: 'Delete account' }))

		expect(deleteAccount).toHaveBeenCalledTimes(1)
		expect(assign).not.toHaveBeenCalled()
	})

	it('disables the form while the deletion is pending', () => {
		mockDeleteUser({ isPending: true })
		const { input } = renderModal()

		expect(input).toBeDisabled()
		expect(screen.getByRole('button', { name: 'Cancel' })).toBeDisabled()
		expect(screen.getByRole('button', { name: 'Deleting...' })).toBeDisabled()
	})

	it('stays busy and cannot be dismissed after success, until the reload', async () => {
		const user = userEvent.setup()
		mockDeleteUser({ isSuccess: true })
		const { onOpenChange } = renderModal()

		expect(screen.getByRole('button', { name: 'Deleting...' })).toBeDisabled()

		await user.keyboard('{Escape}')

		expect(onOpenChange).not.toHaveBeenCalled()
	})

	it('closes and clears the confirmation when cancelled', async () => {
		const user = userEvent.setup()
		const { input, onOpenChange } = renderModal()

		await user.type(input, 'DELETE')
		await user.click(screen.getByRole('button', { name: 'Cancel' }))

		expect(onOpenChange).toHaveBeenCalledWith(false)
		expect(input).toHaveValue('')
	})
})
