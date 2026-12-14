import { createFileRoute, Link, useRouter } from '@tanstack/react-router'
import { LucideArrowLeft } from 'lucide-react'
import { Logo } from '#/components/ui/logo'
import { SITE_URL } from '#/constants/site-url'
import { useScrollSpy } from '#/hooks/use-scroll-spy'
import { m } from '#/paraglide/messages'
import { scrollTo } from '#/utils/scroll-to'

export const Route = createFileRoute('/terms')({
	head: () => ({
		meta: [
			{ title: m.terms_page_title() },
			{ name: 'description', content: m.terms_meta_description() },
		],
		links: [{ rel: 'canonical', href: `${SITE_URL}/terms` }],
	}),
	component: TermsOfService,
})

const sections = [
	'acceptance',
	'use',
	'account',
	'content',
	'termination',
	'liability',
	'changes',
	'contact',
]

function TermsOfService() {
	const router = useRouter()
	const activeSection = useScrollSpy(sections)

	const labels: Record<string, string> = {
		acceptance: m.terms_nav_acceptance(),
		use: m.terms_nav_use(),
		account: m.terms_nav_account(),
		content: m.terms_nav_content(),
		termination: m.terms_nav_termination(),
		liability: m.terms_nav_liability(),
		changes: m.terms_nav_changes(),
		contact: m.terms_nav_contact(),
	}

	const items = sections.map((id, index) => ({
		id,
		label: `${index + 1}. ${labels[id]}`,
	}))

	const useItems = [
		m.terms_use_item_track(),
		m.terms_use_item_log(),
		m.terms_use_item_goals(),
		m.terms_use_item_stats(),
	]

	const isActive = (id: string) =>
		activeSection === id
			? 'text-accent border-l-accent bg-accent/6'
			: 'border-transparent hover:text-text hover:bg-surface'

	return (
		<div className="min-h-dvh">
			<div className="sticky top-0 bg-bg/85 z-10 backdrop-blur-md">
				<nav className="flex w-full items-center justify-between h-17 px-5 sm:px-10">
					<Logo />

					<button
						type="button"
						onClick={() => router.history.back()}
						className="flex items-center justify-center gap-2 text-muted cursor-pointer hover:text-accent transition-colors"
					>
						<LucideArrowLeft className="size-4" />
						<p className="font-mono text-xs tracking-wider">
							{m.legal_back_to_app()}
						</p>
					</button>
				</nav>
				<div aria-hidden="true" className="w-full h-px bg-border" />
			</div>

			<div className="grid sm:grid-cols-[220px_1fr] max-w-240 mx-auto gap-10 md:gap-14 p-[56px_20px] md:p-[56px_40px] lg:p-14 pb-25 items-start">
				<aside className="hidden sm:block sticky top-22 animate-fade-up [animation-delay:0.05s]">
					<nav aria-label={m.legal_on_this_page()}>
						<p className="font-mono uppercase text-xs tracking-widest text-muted mb-3">
							{m.legal_on_this_page()}
						</p>
						<ul className="flex flex-col gap-0.5 text-sm text-muted">
							{items.map((item) => (
								<li key={item.id}>
									<a
										href={`#${item.id}`}
										onClick={scrollTo(item.id)}
										className={`block border-l-2 w-full py-1.5 px-3 rounded-md ${isActive(item.id)}`}
										aria-current={
											activeSection === item.id ? 'true' : undefined
										}
									>
										{item.label}
									</a>
								</li>
							))}
						</ul>
					</nav>

					<div aria-hidden="true" className="w-full h-px my-4 bg-border" />

					<div className="text-xs/[1.7] text-muted font-mono">
						<p>
							{m.terms_also_read()} <br />
							<Link
								to="/privacy"
								className="text-accent2 cursor-pointer hover:underline"
							>
								{m.legal_privacy()} →
							</Link>
						</p>
					</div>
				</aside>

				<main className="animate-fade-up [animation-delay:0.1s]">
					<div className="space-y-2.5 mb-10">
						<p className="text-xs uppercase font-mono text-accent tracking-widest">
							{m.legal_eyebrow()}
						</p>
						<h1 className="font-serif font-bold text-4xl/[1.15] tracking-tight">
							{m.legal_terms()}
						</h1>
						<p className="font-mono text-muted text-sm">
							{m.terms_last_update()}
						</p>
					</div>

					<div className="bg-surface border border-border border-l-3 border-l-accent rounded-xl p-5 text-sm/[1.7] text-text/75 mb-12">
						{m.terms_intro()}
					</div>

					<div className="space-y-12">
						<section id="acceptance" className="scroll-mt-25">
							<p className="font-mono text-accent uppercase text-xs tracking-widest mb-2">
								{m.legal_section_label({ number: 1 })}
							</p>
							<h2 className="font-serif font-semibold text-xl tracking-[-0.01em] mb-4 pb-3 border-b border-border">
								{m.terms_acceptance_title()}
							</h2>
							<div className="space-y-3 text-sm/[1.8] text-text/70">
								<p>{m.terms_acceptance_p1()}</p>
								<p>{m.terms_acceptance_p2()}</p>
							</div>
						</section>

						<section id="use" className="scroll-mt-25">
							<p className="font-mono text-accent uppercase text-xs tracking-widest mb-2">
								{m.legal_section_label({ number: 2 })}
							</p>
							<h2 className="font-serif font-semibold text-xl tracking-[-0.01em] mb-4 pb-3 border-b border-border">
								{m.terms_use_title()}
							</h2>
							<div className="space-y-3 text-sm/[1.8] text-text/70">
								<p>{m.terms_use_intro()}</p>

								<ul className="flex flex-col gap-2 pl-1">
									{useItems.map((text) => (
										<li key={text}>
											<div className="flex gap-2.5 items-center">
												<div
													aria-hidden="true"
													className="h-px w-1.5 bg-accent"
												/>
												<p>{text}</p>
											</div>
										</li>
									))}
								</ul>

								<p>{m.terms_use_outro()}</p>
							</div>
						</section>

						<section id="account" className="scroll-mt-25">
							<p className="font-mono text-accent uppercase text-xs tracking-widest mb-2">
								{m.legal_section_label({ number: 3 })}
							</p>
							<h2 className="font-serif font-semibold text-xl tracking-[-0.01em] mb-4 pb-3 border-b border-border">
								{m.terms_account_title()}
							</h2>
							<div className="space-y-3 text-sm/[1.8] text-text/70">
								<p>
									{m.terms_account_p1_before()}{' '}
									<strong className="font-medium text-text">OAuth 2.0</strong>{' '}
									{m.terms_account_p1_after()}
								</p>
								<p>{m.terms_account_p2()}</p>
							</div>
						</section>

						<section id="content" className="scroll-mt-25">
							<p className="font-mono text-accent uppercase text-xs tracking-widest mb-2">
								{m.legal_section_label({ number: 4 })}
							</p>
							<h2 className="font-serif font-semibold text-xl tracking-[-0.01em] mb-4 pb-3 border-b border-border">
								{m.terms_content_title()}
							</h2>
							<div className="space-y-3 text-sm/[1.8] text-text/70">
								<p>{m.terms_content_p1()}</p>
								<p>{m.terms_content_p2()}</p>
								<p>{m.terms_content_p3()}</p>
							</div>
						</section>

						<section id="termination" className="scroll-mt-25">
							<p className="font-mono text-accent uppercase text-xs tracking-widest mb-2">
								{m.legal_section_label({ number: 5 })}
							</p>
							<h2 className="font-serif font-semibold text-xl tracking-[-0.01em] mb-4 pb-3 border-b border-border">
								{m.terms_termination_title()}
							</h2>
							<div className="space-y-3 text-sm/[1.8] text-text/70">
								<p>{m.terms_termination_p1()}</p>
								<p>{m.terms_termination_p2()}</p>
							</div>
						</section>

						<section id="liability" className="scroll-mt-25">
							<p className="font-mono text-accent uppercase text-xs tracking-widest mb-2">
								{m.legal_section_label({ number: 6 })}
							</p>
							<h2 className="font-serif font-semibold text-xl tracking-[-0.01em] mb-4 pb-3 border-b border-border">
								{m.terms_liability_title()}
							</h2>
							<div className="space-y-3 text-sm/[1.8] text-text/70">
								<p>
									{m.terms_liability_p1_before()}{' '}
									<strong className="font-medium text-text">
										{m.terms_liability_p1_highlight()}
									</strong>{' '}
									{m.terms_liability_p1_after()}
								</p>
								<p>{m.terms_liability_p2()}</p>
							</div>
						</section>

						<section id="changes" className="scroll-mt-25">
							<p className="font-mono text-accent uppercase text-xs tracking-widest mb-2">
								{m.legal_section_label({ number: 7 })}
							</p>
							<h2 className="font-serif font-semibold text-xl tracking-[-0.01em] mb-4 pb-3 border-b border-border">
								{m.terms_changes_title()}
							</h2>
							<div className="space-y-3 text-sm/[1.8] text-text/70">
								<p>{m.terms_changes_p1()}</p>
								<p>{m.terms_changes_p2()}</p>
							</div>
						</section>

						<section id="contact" className="scroll-mt-25">
							<p className="font-mono text-accent uppercase text-xs tracking-widest mb-2">
								{m.legal_section_label({ number: 8 })}
							</p>
							<h2 className="font-serif font-semibold text-xl tracking-[-0.01em] mb-4 pb-3 border-b border-border">
								{m.terms_contact_title()}
							</h2>
							<div className="space-y-3 text-sm/[1.8] text-text/70">
								<p>
									{m.terms_contact_text()}{' '}
									<a
										href="mailto:cardoso.matheusbs@gmail.com"
										className="text-text hover:text-accent transition-colors"
									>
										<strong className="font-medium underline underline-offset-2">
											cardoso.matheusbs@gmail.com
										</strong>
									</a>
									.
								</p>
							</div>
						</section>
					</div>

					<footer className="mt-12 flex items-center justify-between pt-6 border-t border-border">
						<p className="font-mono text-xs text-muted">
							MyBookList ·{' '}
							<Link to="/privacy" className="text-accent2 hover:underline">
								{m.legal_privacy()}
							</Link>{' '}
							· &copy; 2026
						</p>

						<button
							type="button"
							onClick={() => router.history.back()}
							className="px-4 py-2 bg-surface border border-border rounded-lg text-xs text-accent cursor-pointer hover:text-text hover:border-white/20 hover:underline"
						>
							← {m.legal_back_to_app()}
						</button>
					</footer>
				</main>
			</div>
		</div>
	)
}
