import { expect, type Page } from '@playwright/test'
import { API_URL, authTest, seedBook, seedSession } from './fixtures/api'

function waitForClientReady(page: Page) {
	const goalsEndpoint = new URL('/goals', API_URL)
	return page.waitForResponse(
		(response) =>
			new URL(response.url()).origin === goalsEndpoint.origin &&
			new URL(response.url()).pathname === goalsEndpoint.pathname &&
			response.request().method() === 'GET',
	)
}

async function openDeleteAccountDialog(page: Page) {
	await page
		.getByRole('region', { name: 'Delete account' })
		.getByRole('button', { name: 'Delete account' })
		.click()
	const dialog = page.getByRole('dialog')
	await expect(dialog).toBeVisible()
	await expect(
		dialog.getByText('Delete your account?', { exact: true }),
	).toBeVisible()
	return dialog
}

authTest(
	'deletes the account and returns to the logged-out landing page',
	async ({ authenticated }) => {
		const { context, user } = authenticated
		const request = context.request
		const book = await seedBook(request, {
			title: `E2E account deletion ${Date.now()}`,
			currentPage: 1,
			totalPages: 10,
			status: 'reading',
		})
		await seedSession(request, {
			bookId: book.id,
			fromPage: 1,
			toPage: 3,
		})
		const goalResponse = await request.post(`${API_URL}/goals`, {
			data: { target: 3 },
		})
		expect(goalResponse.ok()).toBeTruthy()

		const oldSessionCookie = (await context.cookies(API_URL))
			.map(({ name, value }) => `${name}=${value}`)
			.join('; ')
		expect(oldSessionCookie).not.toBe('')

		const page = await context.newPage()
		const clientReady = waitForClientReady(page)
		await page.goto('/profile')
		await clientReady
		await expect(page.getByRole('heading', { name: 'Profile' })).toBeVisible()

		const accountDetails = page.getByRole('region', { name: 'Account details' })
		await expect(accountDetails).toBeVisible()
		await expect(
			accountDetails.getByText(user.name, { exact: true }),
		).toBeVisible()
		await expect(
			accountDetails.getByText(user.email, { exact: true }),
		).toBeVisible()
		const memberSince = new Date(user.createdAt).toLocaleDateString('en-US', {
			month: 'long',
			year: 'numeric',
		})
		await expect(
			page.getByText(`Member since ${memberSince}`, { exact: true }),
		).toBeVisible()

		const dialog = await openDeleteAccountDialog(page)
		const confirmation = dialog.getByRole('textbox', {
			name: 'Type DELETE to confirm',
		})
		const confirmButton = dialog.getByRole('button', {
			name: 'Delete account',
		})
		await expect(confirmButton).toBeDisabled()
		await confirmation.fill(' DELETE ')
		await expect(confirmButton).toBeEnabled()

		const deleteEndpoint = new URL('/users/me', API_URL).toString()
		const deleteResponsePromise = page.waitForResponse(
			(response) =>
				response.url() === deleteEndpoint &&
				response.request().method() === 'DELETE',
		)
		const landingNavigationPromise = page.waitForURL(
			(url) => url.pathname === '/',
		)
		await confirmButton.click()

		const deleteResponse = await deleteResponsePromise
		expect(deleteResponse.ok()).toBeTruthy()
		await landingNavigationPromise
		await expect(page.getByRole('link', { name: 'Get Started' })).toBeVisible()
		await expect(page.getByRole('link', { name: 'Go to app' })).toHaveCount(0)

		// The 401 comes from the JWT strategy, which looks the user up on every
		// request. That the data is gone through the cascade is covered by the
		// API's own e2e suite.
		const meResponse = await request.get(
			new URL('/auth/me', API_URL).toString(),
			{ headers: { Cookie: oldSessionCookie } },
		)
		expect(meResponse.status()).toBe(401)

		await page.goto('/home')
		await expect(page).toHaveURL(/\/login(?:\?.*)?$/)
		await expect(
			page.getByRole('heading', { name: /Sign In to MyBookList/ }),
		).toBeVisible()
	},
)

authTest(
	'can cancel account deletion and keep using the account',
	async ({ authenticated }) => {
		const page = await authenticated.context.newPage()

		const clientReady = waitForClientReady(page)
		await page.goto('/profile')
		await clientReady
		const dialog = await openDeleteAccountDialog(page)
		await dialog
			.getByRole('textbox', { name: 'Type DELETE to confirm' })
			.fill('DELETE')
		await expect(
			dialog.getByRole('button', { name: 'Delete account' }),
		).toBeEnabled()
		await dialog.getByRole('button', { name: 'Cancel' }).click()
		await expect(dialog).toBeHidden()

		// Reopening without a reload proves the typed text was cleared.
		const reopened = await openDeleteAccountDialog(page)
		await expect(
			reopened.getByRole('textbox', { name: 'Type DELETE to confirm' }),
		).toHaveValue('')
		await expect(
			reopened.getByRole('button', { name: 'Delete account' }),
		).toBeDisabled()

		await page.goto('/home')
		await expect(page.getByRole('heading', { name: 'Bookshelf' })).toBeVisible()
	},
)

authTest(
	'does not submit account deletion for lowercase confirmation text',
	async ({ authenticated }) => {
		const page = await authenticated.context.newPage()
		let deleteRequests = 0
		const deleteEndpoint = new URL('/users/me', API_URL).toString()
		page.on('request', (request) => {
			if (request.url() === deleteEndpoint && request.method() === 'DELETE') {
				deleteRequests += 1
			}
		})

		const clientReady = waitForClientReady(page)
		await page.goto('/profile')
		await clientReady
		const dialog = await openDeleteAccountDialog(page)
		const confirmation = dialog.getByRole('textbox', {
			name: 'Type DELETE to confirm',
		})
		await confirmation.fill('delete')
		await expect(
			dialog.getByRole('button', { name: 'Delete account' }),
		).toBeDisabled()
		await confirmation.press('Enter')
		await expect(dialog).toBeVisible()
		await dialog.getByRole('button', { name: 'Cancel' }).click()
		await expect(dialog).toBeHidden()
		expect(deleteRequests).toBe(0)

		await page.goto('/home')
		await expect(page.getByRole('heading', { name: 'Bookshelf' })).toBeVisible()
	},
)

authTest(
	'reaches the profile page from the user menu and retakes the reading speed test',
	async ({ authenticated }) => {
		const { context, user } = authenticated
		const page = await context.newPage()

		const clientReady = waitForClientReady(page)
		await page.goto('/home')
		await clientReady
		await page.getByRole('button', { name: 'Open user menu' }).click()
		await page.getByRole('menuitem', { name: 'View profile' }).click()
		await expect(page).toHaveURL(/\/profile$/)
		await expect(page.getByRole('heading', { name: 'Profile' })).toBeVisible()

		const accountDetails = page.getByRole('region', { name: 'Account details' })
		await expect(accountDetails).toBeVisible()
		await expect(
			accountDetails.getByText(user.name, { exact: true }),
		).toBeVisible()
		await expect(
			accountDetails.getByText(user.email, { exact: true }),
		).toBeVisible()
		await expect(
			page.getByRole('heading', { name: 'Reading pace' }),
		).toBeVisible()

		await page.getByRole('link', { name: 'Retake test' }).click()
		await expect(page).toHaveURL(/\/reading-speed$/)
	},
)
