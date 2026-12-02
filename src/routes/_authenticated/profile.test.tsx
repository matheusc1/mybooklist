import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { renderWithRoute, screen, within } from '#/test/test-utils'
import type { User } from '#/types/user'

const auth = vi.hoisted(() => ({ useMe: vi.fn() }))

vi.mock('#/hooks/use-auth', async (importOriginal) => ({
	...(await importOriginal<typeof import('#/hooks/use-auth')>()),
	useMe: auth.useMe,
}))

vi.mock('#/components/modals/delete-account-modal', () => ({
	DeleteAccountModal: ({ open }: { open: boolean }) =>
		open ? <div role="dialog">Delete account modal</div> : null,
}))

const baseUser: User = {
	id: 'user-1',
	email: 'test@example.com',
	name: 'Test User',
	avatarUrl: null,
	readingSpeed: 250,
	createdAt: '2026-03-15T10:00:00.000Z',
}

async function renderProfile(overrides: Partial<User> = {}) {
	auth.useMe.mockReturnValue({ data: { ...baseUser, ...overrides } })
	await renderWithRoute('/profile', { authenticated: true })

	return {
		details: screen.getByRole('region', { name: 'Account details' }),
		pace: screen.getByRole('region', { name: 'Reading pace' }),
		danger: screen.getByRole('region', { name: 'Delete account' }),
	}
}

beforeEach(() => {
	vi.clearAllMocks()
	// Keeps the onboarding guard from redirecting users without a measured pace.
	sessionStorage.setItem('reading-speed-prompted', 'true')
})

afterEach(() => {
	sessionStorage.clear()
})

describe('Profile', () => {
	it('shows the account identity and the member-since date', async () => {
		const { details } = await renderProfile({
			name: 'Ada Lovelace',
			email: 'ada@example.com',
		})

		expect(
			screen.getByRole('heading', { level: 1, name: 'Profile' }),
		).toBeInTheDocument()
		expect(within(details).getByText('Ada Lovelace')).toBeInTheDocument()
		expect(within(details).getByText('ada@example.com')).toBeInTheDocument()
		expect(
			within(details).getByText('Member since March 2026'),
		).toBeInTheDocument()
	})

	it('shows the provider avatar without sending a referrer', async () => {
		const { details } = await renderProfile({
			avatarUrl: 'https://example.com/avatar.png',
		})

		const avatar = details.querySelector('img')
		expect(avatar).toHaveAttribute('src', 'https://example.com/avatar.png')
		expect(avatar).toHaveAttribute('referrerpolicy', 'no-referrer')
	})

	it('falls back to the first letter of the name when there is no avatar', async () => {
		const { details } = await renderProfile({ avatarUrl: null })

		expect(details.querySelector('img')).not.toBeInTheDocument()
		expect(within(details).getByText('T')).toBeInTheDocument()
	})

	it('shows the reading pace in minutes and seconds', async () => {
		const { pace } = await renderProfile({ readingSpeed: 250 })

		expect(within(pace).getByText('4')).toBeInTheDocument()
		expect(within(pace).getByText('min')).toBeInTheDocument()
		expect(within(pace).getByText('10')).toBeInTheDocument()
		expect(within(pace).getByText('sec')).toBeInTheDocument()
		expect(within(pace).getByText('per page')).toBeInTheDocument()
	})

	it('omits the seconds when the pace is a whole number of minutes', async () => {
		const { pace } = await renderProfile({ readingSpeed: 120 })

		expect(within(pace).getByText('2')).toBeInTheDocument()
		expect(within(pace).getByText('min')).toBeInTheDocument()
		expect(within(pace).queryByText('sec')).not.toBeInTheDocument()
	})

	it('links to the reading speed test to retake it', async () => {
		const { pace } = await renderProfile({ readingSpeed: 250 })

		expect(
			within(pace).getByRole('link', { name: 'Retake test' }),
		).toHaveAttribute('href', '/reading-speed')
	})

	it('invites the user to take the test when the pace was never measured', async () => {
		const { pace } = await renderProfile({ readingSpeed: null })

		expect(within(pace).getByText('Not measured yet')).toBeInTheDocument()
		expect(within(pace).queryByText('per page')).not.toBeInTheDocument()
		expect(
			within(pace).getByRole('link', { name: 'Take test' }),
		).toHaveAttribute('href', '/reading-speed')
	})

	it('explains that retaking the test only affects future sessions', async () => {
		const { pace } = await renderProfile()

		expect(
			within(pace).getByText(/only affects sessions you log from now on/i),
		).toBeInTheDocument()
	})

	it('opens the delete account modal from the danger zone', async () => {
		const user = userEvent.setup()
		const { danger } = await renderProfile()
		expect(screen.queryByRole('dialog')).not.toBeInTheDocument()

		await user.click(
			within(danger).getByRole('button', { name: 'Delete account' }),
		)

		expect(screen.getByRole('dialog')).toHaveTextContent('Delete account modal')
	})
})
