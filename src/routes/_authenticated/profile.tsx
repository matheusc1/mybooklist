import { createFileRoute, Link } from '@tanstack/react-router'
import { useState } from 'react'
import { DeleteAccountModal } from '#/components/modals/delete-account-modal'
import { Button, button } from '#/components/ui/button'
import { useMe } from '#/hooks/use-auth'

export const Route = createFileRoute('/_authenticated/profile')({
	head: () => ({
		meta: [{ title: 'Profile | MyBookList' }],
	}),
	component: Profile,
})

function PaceValue({ seconds }: { seconds: number }) {
	const minutes = Math.floor(seconds / 60)
	const remainder = seconds % 60

	return (
		<p className="flex flex-wrap items-baseline gap-x-1.5 font-serif font-bold text-accent leading-none lining-nums">
			<span className="text-4xl">{minutes}</span>
			<span className="font-sans text-sm font-normal text-muted">min</span>
			{remainder > 0 && (
				<>
					<span className="ml-1.5 text-4xl">{remainder}</span>
					<span className="font-sans text-sm font-normal text-muted">sec</span>
				</>
			)}
			<span className="ml-1.5 font-sans text-sm font-normal text-muted">
				per page
			</span>
		</p>
	)
}

function Profile() {
	const { data: user } = useMe()
	const [deleteOpen, setDeleteOpen] = useState(false)

	if (!user) return null

	const memberSince = new Date(user.createdAt).toLocaleDateString('en-US', {
		month: 'long',
		year: 'numeric',
	})

	const avatarClassName =
		'size-22 shrink-0 rounded-full ring-4 ring-accent/15 shadow-[0_12px_32px_rgba(0,0,0,0.5)]'

	return (
		<main className="max-w-180 w-full mx-auto px-5 sm:px-7 pt-11 pb-20 animate-fade-up">
			<div className="space-y-1.5 mb-8">
				<p className="font-mono text-xs text-accent uppercase tracking-widest">
					Account
				</p>
				<h1 className="font-serif font-bold text-3xl tracking-tight">
					Profile
				</h1>
			</div>

			<div className="space-y-4">
				<section
					aria-label="Account details"
					className="bg-surface border border-border rounded-2xl overflow-hidden"
				>
					<div className="h-0.5 bg-gradient-progress" />

					<div className="flex flex-col gap-5 sm:gap-6 sm:flex-row sm:items-center p-6">
						{user.avatarUrl ? (
							<img
								src={user.avatarUrl}
								alt=""
								referrerPolicy="no-referrer"
								className={`${avatarClassName} object-cover`}
							/>
						) : (
							<div
								aria-hidden="true"
								className={`${avatarClassName} bg-gradient-avatar flex items-center justify-center text-2xl font-semibold text-bg uppercase`}
							>
								{user.name.charAt(0) || '?'}
							</div>
						)}

						<div className="min-w-0 space-y-3">
							<div>
								<p className="font-serif font-semibold text-2xl tracking-tight">
									{user.name}
								</p>
								<p className="font-mono text-sm text-muted break-all">
									{user.email}
								</p>
							</div>
							<span className="inline-flex items-center font-mono text-xs uppercase tracking-wider text-accent bg-accent/8 border border-accent/20 rounded-full px-3 py-1">
								Member since {memberSince}
							</span>
						</div>
					</div>
				</section>

				<section
					aria-labelledby="pace-title"
					className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 bg-surface border border-border rounded-2xl p-6"
				>
					<div>
						<h2
							id="pace-title"
							className="font-mono text-xs uppercase tracking-widest text-muted mb-3"
						>
							Reading pace
						</h2>
						{user.readingSpeed ? (
							<PaceValue seconds={user.readingSpeed} />
						) : (
							<p className="font-serif font-bold text-2xl text-muted leading-none">
								Not measured yet
							</p>
						)}
						<p className="text-sm/[1.65] text-muted max-w-85 mt-3">
							Used to estimate session duration. Retaking the test only affects
							sessions you log from now on. Past sessions keep the speed
							recorded at the time.
						</p>
					</div>

					<Link
						to="/reading-speed"
						className={button({ variant: 'ghost', className: 'shrink-0' })}
					>
						{user.readingSpeed ? 'Retake test' : 'Take test'}
					</Link>
				</section>

				<section
					aria-labelledby="danger-title"
					className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 border border-danger/25 bg-linear-to-b from-danger/5 to-surface rounded-2xl p-6"
				>
					<div>
						<p className="font-mono text-xs uppercase tracking-widest text-danger/85 mb-3">
							Danger zone
						</p>
						<h2 id="danger-title" className="font-serif font-semibold mb-1.5">
							Delete account
						</h2>
						<p className="text-sm/[1.65] text-muted max-w-100">
							Permanently delete your account and everything in it. This can't
							be undone.
						</p>
					</div>

					<Button
						variant="ghost"
						className="shrink-0 hover:text-danger hover:bg-danger/10 hover:border-danger/35"
						onClick={() => setDeleteOpen(true)}
					>
						Delete account
					</Button>
				</section>
			</div>

			<DeleteAccountModal open={deleteOpen} onOpenChange={setDeleteOpen} />
		</main>
	)
}
