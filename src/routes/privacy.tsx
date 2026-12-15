import { createFileRoute, Link, useRouter } from '@tanstack/react-router'
import { LucideArrowLeft } from 'lucide-react'
import { Logo } from '#/components/ui/logo'
import { SITE_URL } from '#/constants/site-url'
import { useScrollSpy } from '#/hooks/use-scroll-spy'
import { m } from '#/paraglide/messages'
import { scrollTo } from '#/utils/scroll-to'

export const Route = createFileRoute('/privacy')({
	head: () => ({
		meta: [
			{ title: m.privacy_page_title() },
			{ name: 'description', content: m.privacy_meta_description() },
		],
		links: [{ rel: 'canonical', href: `${SITE_URL}/privacy` }],
	}),
	component: PrivacyPolicy,
})

const sections = [
	'collect',
	'use',
	'storage',
	'sharing',
	'providers',
	'rights',
	'retention',
	'contact',
]

function PrivacyPolicy() {
	const router = useRouter()
	const activeSection = useScrollSpy(sections)

	const labels: Record<string, string> = {
		collect: m.privacy_nav_collect(),
		use: m.privacy_nav_use(),
		storage: m.privacy_nav_storage(),
		sharing: m.privacy_nav_sharing(),
		providers: m.privacy_nav_providers(),
		rights: m.privacy_nav_rights(),
		retention: m.privacy_nav_retention(),
		contact: m.legal_contact(),
	}

	const items = sections.map((id, index) => ({
		id,
		label: `${index + 1}. ${labels[id]}`,
	}))

	const collectItems = [
		{
			label: m.privacy_collect_name_label(),
			text: m.privacy_collect_name_desc(),
		},
		{
			label: m.privacy_collect_email_label(),
			text: m.privacy_collect_email_desc(),
		},
		{
			label: m.privacy_collect_photo_label(),
			text: m.privacy_collect_photo_desc(),
		},
		{
			label: m.privacy_collect_reading_label(),
			text: m.privacy_collect_reading_desc(),
		},
	]

	const useItems = [
		m.privacy_use_item_auth(),
		m.privacy_use_item_display(),
		m.privacy_use_item_associate(),
		m.privacy_use_item_manage(),
	]

	const rightsItems = [
		m.privacy_rights_item_access(),
		m.privacy_rights_item_edit(),
		m.privacy_rights_item_delete(),
		m.privacy_rights_item_revoke(),
	]

	const providers = [
		{ name: 'Google/GitHub', desc: m.privacy_sharing_google_desc() },
		{ name: 'Neon', desc: m.privacy_sharing_neon_desc() },
		{ name: 'Render', desc: m.privacy_sharing_render_desc() },
		{ name: 'Vercel', desc: m.privacy_sharing_vercel_desc() },
	]

	const isActive = (id: string) =>
		activeSection === id
			? 'text-accent2 border-l-accent2 bg-accent2/6'
			: 'border-transparent hover:text-text hover:bg-surface'

	return (
		<div className="min-h-dvh">
			<div className="sticky top-0 bg-bg/85 z-10 backdrop-blur-md">
				<nav className="flex w-full items-center justify-between h-17 px-5 sm:px-10">
					<Logo />

					<button
						type="button"
						onClick={() => router.history.back()}
						className="flex items-center justify-center gap-2 text-muted cursor-pointer hover:text-accent2 transition-colors"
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
							{m.privacy_also_read()} <br />
							<Link
								to="/terms"
								className="text-accent cursor-pointer hover:underline"
							>
								{m.legal_terms()} →
							</Link>
						</p>
					</div>
				</aside>

				<main className="animate-fade-up [animation-delay:0.1s]">
					<div className="space-y-2.5 mb-10">
						<p className="text-xs uppercase font-mono text-accent2 tracking-widest">
							{m.legal_eyebrow()}
						</p>
						<h1 className="font-serif font-bold text-4xl/[1.15] tracking-tight">
							{m.legal_privacy()}
						</h1>
						<p className="font-mono text-muted text-sm">
							{m.legal_last_update()}
						</p>
					</div>

					<div className="bg-surface border border-border border-l-3 border-l-accent2 rounded-xl p-5 text-sm/[1.7] text-text/75 mb-12">
						{m.privacy_intro()}
					</div>

					<div className="space-y-12">
						<section id="collect" className="scroll-mt-25">
							<p className="font-mono text-accent2 uppercase text-xs tracking-widest mb-2">
								{m.legal_section_label({ number: 1 })}
							</p>
							<h2 className="font-serif font-semibold text-xl tracking-[-0.01em] mb-4 pb-3 border-b border-border">
								{m.privacy_collect_title()}
							</h2>
							<div className="space-y-3 text-sm/[1.8] text-text/70">
								<p>{m.privacy_collect_intro()}</p>

								<dl className="bg-surface2 p-4 border border-border rounded-xl flex flex-col gap-2.5">
									{collectItems.map((item) => (
										<div key={item.label} className="flex gap-3 items-start">
											<dt className="font-mono text-xs uppercase tracking-wider text-accent2 min-w-30 mt-0.5">
												{item.label}
											</dt>
											<dd className="text-text/70 text-sm/[1.6]">
												{item.text}
											</dd>
										</div>
									))}
								</dl>

								<p>{m.privacy_collect_outro()}</p>
							</div>
						</section>

						<section id="use" className="scroll-mt-25">
							<p className="font-mono text-accent2 uppercase text-xs tracking-widest mb-2">
								{m.legal_section_label({ number: 2 })}
							</p>
							<h2 className="font-serif font-semibold text-xl tracking-[-0.01em] mb-4 pb-3 border-b border-border">
								{m.privacy_use_title()}
							</h2>
							<div className="space-y-3 text-sm/[1.8] text-text/70">
								<p>{m.privacy_use_intro()}</p>

								<ul className="flex flex-col gap-2 pl-1">
									{useItems.map((text) => (
										<li key={text}>
											<div className="flex gap-2.5 items-center">
												<div
													aria-hidden="true"
													className="h-px w-1.5 bg-accent2"
												/>
												<p>{text}</p>
											</div>
										</li>
									))}
								</ul>

								<p>
									{m.privacy_use_outro_before()}{' '}
									<strong className="font-medium text-text">
										{m.privacy_use_outro_highlight()}
									</strong>{' '}
									{m.privacy_use_outro_after()}
								</p>
							</div>
						</section>

						<section id="storage" className="scroll-mt-25">
							<p className="font-mono text-accent2 uppercase text-xs tracking-widest mb-2">
								{m.legal_section_label({ number: 3 })}
							</p>
							<h2 className="font-serif font-semibold text-xl tracking-[-0.01em] mb-4 pb-3 border-b border-border">
								{m.privacy_storage_title()}
							</h2>
							<div className="space-y-3 text-sm/[1.8] text-text/70">
								<p>
									{m.privacy_storage_p1_before()}{' '}
									<strong className="font-medium text-text">
										{m.privacy_storage_p1_highlight()}
									</strong>{' '}
									{m.privacy_storage_p1_after()}
								</p>
								<p>{m.privacy_storage_p2()}</p>
							</div>
						</section>

						<section id="sharing" className="scroll-mt-25">
							<p className="font-mono text-accent2 uppercase text-xs tracking-widest mb-2">
								{m.legal_section_label({ number: 4 })}
							</p>
							<h2 className="font-serif font-semibold text-xl tracking-[-0.01em] mb-4 pb-3 border-b border-border">
								{m.privacy_sharing_title()}
							</h2>
							<div className="space-y-3 text-sm/[1.8] text-text/70">
								<p>{m.privacy_sharing_p1()}</p>
								<p>{m.privacy_sharing_p2()}</p>

								<ul className="flex flex-col gap-2 pl-1">
									{providers.map((provider) => (
										<li key={provider.name}>
											<div className="flex gap-2.5 items-center">
												<div
													aria-hidden="true"
													className="h-px w-1.5 bg-accent2"
												/>
												<p className="font-medium text-text">{provider.name}</p>
												<p>— {provider.desc}</p>
											</div>
										</li>
									))}
								</ul>

								<p>{m.privacy_sharing_outro()}</p>
							</div>
						</section>

						<section id="providers" className="scroll-mt-25">
							<p className="font-mono text-accent2 uppercase text-xs tracking-widest mb-2">
								{m.legal_section_label({ number: 5 })}
							</p>
							<h2 className="font-serif font-semibold text-xl tracking-[-0.01em] mb-4 pb-3 border-b border-border">
								{m.privacy_providers_title()}
							</h2>
							<div className="space-y-3 text-sm/[1.8] text-text/70">
								<p>
									{m.privacy_providers_p1_before()}{' '}
									<strong className="font-medium text-text">
										{m.privacy_providers_p1_highlight()}
									</strong>{' '}
									{m.privacy_providers_p1_after()}
								</p>
								<p>{m.privacy_providers_p2()}</p>
								<p>{m.privacy_providers_p3()}</p>
							</div>
						</section>

						<section id="rights" className="scroll-mt-25">
							<p className="font-mono text-accent2 uppercase text-xs tracking-widest mb-2">
								{m.legal_section_label({ number: 6 })}
							</p>
							<h2 className="font-serif font-semibold text-xl tracking-[-0.01em] mb-4 pb-3 border-b border-border">
								{m.privacy_rights_title()}
							</h2>
							<div className="space-y-3 text-sm/[1.8] text-text/70">
								<p>{m.privacy_rights_intro()}</p>

								<ul className="flex flex-col gap-2 pl-1">
									{rightsItems.map((text) => (
										<li key={text}>
											<div className="flex gap-2.5 items-center">
												<div
													aria-hidden="true"
													className="h-px w-1.5 bg-accent2"
												/>
												<p>{text}</p>
											</div>
										</li>
									))}
								</ul>

								<p>{m.privacy_rights_self_delete()}</p>
								<p>
									{m.privacy_rights_email_before()}{' '}
									<a
										href="mailto:cardoso.matheusbs@gmail.com"
										className="text-text hover:text-accent2 transition-colors"
									>
										<strong className="font-medium underline underline-offset-2">
											cardoso.matheusbs@gmail.com
										</strong>
									</a>{' '}
									{m.privacy_rights_email_after()}
								</p>
							</div>
						</section>

						<section id="retention" className="scroll-mt-25">
							<p className="font-mono text-accent2 uppercase text-xs tracking-widest mb-2">
								{m.legal_section_label({ number: 7 })}
							</p>
							<h2 className="font-serif font-semibold text-xl tracking-[-0.01em] mb-4 pb-3 border-b border-border">
								{m.privacy_retention_title()}
							</h2>
							<div className="space-y-3 text-sm/[1.8] text-text/70">
								<p>{m.privacy_retention_p1()}</p>
								<p>{m.privacy_retention_p2()}</p>
							</div>
						</section>

						<section id="contact" className="scroll-mt-25">
							<p className="font-mono text-accent2 uppercase text-xs tracking-widest mb-2">
								{m.legal_section_label({ number: 8 })}
							</p>
							<h2 className="font-serif font-semibold text-xl tracking-[-0.01em] mb-4 pb-3 border-b border-border">
								{m.legal_contact()}
							</h2>
							<div className="space-y-3 text-sm/[1.8] text-text/70">
								<p>
									{m.privacy_contact_before()}{' '}
									<a
										href="mailto:cardoso.matheusbs@gmail.com"
										className="text-text hover:text-accent2 transition-colors"
									>
										<strong className="font-medium underline underline-offset-2">
											cardoso.matheusbs@gmail.com
										</strong>
									</a>
									. {m.privacy_contact_after()}
								</p>
							</div>
						</section>
					</div>

					<footer className="mt-12 flex items-center justify-between pt-6 border-t border-border">
						<p className="font-mono text-xs text-muted">
							MyBookList ·{' '}
							<Link to="/terms" className="text-accent hover:underline">
								{m.legal_terms()}
							</Link>{' '}
							· &copy; 2026
						</p>

						<button
							type="button"
							onClick={() => router.history.back()}
							className="px-4 py-2 bg-surface border border-border rounded-lg text-xs text-accent2 cursor-pointer hover:text-text hover:border-white/20 hover:underline"
						>
							← {m.legal_back_to_app()}
						</button>
					</footer>
				</main>
			</div>
		</div>
	)
}
