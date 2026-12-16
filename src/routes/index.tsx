import { createFileRoute, Link } from '@tanstack/react-router'
import {
	LucideArrowRight,
	LucideChartLine,
	LucideCompass,
	LucideLibrary,
	LucideLock,
	LucideTarget,
	LucideTimer,
} from 'lucide-react'
import { button } from '#/components/ui/button'
import { Logo } from '#/components/ui/logo'
import { SITE_URL } from '#/constants/site-url'
import { useMe } from '#/hooks/use-auth'
import { useReveal } from '#/hooks/use-reveal'
import { getGithubLoginUrl, getGoogleLoginUrl } from '#/http/auth'
import { m } from '#/paraglide/messages'

export const Route = createFileRoute('/')({
	head: () => ({
		meta: [{ title: m.landing_page_title() }],
		links: [{ rel: 'canonical', href: `${SITE_URL}/` }],
	}),
	component: LandingPage,
})

const finishedBooks = [
	{
		bookCover: '/covers/dune.webp',
		title: 'Dune',
		author: 'Frank Herbert',
		stars: '★★★★☆',
	},
	{
		bookCover: '/covers/we.webp',
		title: 'We',
		author: 'Yevgeny Zamyatin',
		stars: '★★★★★',
	},
	{
		bookCover: '/covers/david-copperfield.webp',
		title: 'David Copperfield',
		author: 'Charles Dickens',
		stars: '★★★☆☆',
	},
]

function LandingPage() {
	const { data: user } = useMe({ meta: { suppressErrorToast: true } })
	const isAuthenticated = !!user

	return (
		<div className="min-h-dvh">
			<header className="sticky top-0 bg-bg/85 z-100 backdrop-blur-md">
				<nav className="flex w-full items-center justify-between h-17 px-5 sm:px-15">
					<Logo textClassName="hidden sm:block" />
					<div className="flex gap-0.5 text-xs sm:text-sm text-muted uppercase tracking-wider transition-all">
						<a
							href="#preview"
							className="uppercase py-1.5 px-3 rounded-md hover:text-text hover:bg-surface2 cursor-pointer"
						>
							{m.landing_nav_preview()}
						</a>

						<a
							href="#features"
							className="uppercase py-1.5 px-3 rounded-md hover:text-text hover:bg-surface2 cursor-pointer"
						>
							{m.landing_features()}
						</a>
					</div>
					{isAuthenticated ? (
						<Link to="/home" className={button({ size: 'sm' })}>
							{m.landing_nav_go_to_app()}
							<LucideArrowRight className="size-4 hidden sm:block" />
						</Link>
					) : (
						<Link to="/login" className={button({ size: 'sm' })}>
							{m.landing_nav_get_started()}
							<LucideArrowRight className="size-4 hidden sm:block" />
						</Link>
					)}
				</nav>
				<div aria-hidden="true" className="w-full h-px bg-border" />
			</header>

			<main>
				<HeroSection isAuthenticated={isAuthenticated} />
				<PreviewSection />
				<FeaturesSection />
				<QuoteSection />
				<CtaSection isAuthenticated={isAuthenticated} />
			</main>

			<FooterSection />
		</div>
	)
}

function HeroSection({ isAuthenticated }: { isAuthenticated: boolean }) {
	return (
		<section className="relative flex items-center justify-center min-h-[calc(100dvh-69px)] overflow-hidden px-5 sm:px-15">
			<div
				aria-hidden="true"
				className="absolute -top-25 -left-25 w-175 h-175 pointer-events-none z-0 bg-[radial-gradient(ellipse_at_center,rgba(200,169,110,0.09)_0%,transparent_65%)]"
			/>
			<div
				aria-hidden="true"
				className="absolute -bottom-20 -right-20 w-150 h-150 pointer-events-none z-0 bg-[radial-gradient(ellipse_at_center,rgba(139,184,168,0.07)_0%,transparent_65%)]"
			/>

			<div
				aria-hidden="true"
				className="absolute left-15 top-0 bottom-0 w-px bg-[linear-gradient(to_bottom,transparent,rgba(200,169,110,0.15),transparent)] hidden sm:block"
			/>

			<div
				aria-hidden="true"
				className="absolute inset-0 z-0 overflow-hidden pointer-events-none flex flex-col justify-center"
			>
				<div
					className="deco-title text-white/2 static"
					style={{ fontSize: 'clamp(80px, 12vw, 160px)', marginLeft: '-2%' }}
				>
					To Kill a Mockingbird
				</div>
				<div
					className="deco-title text-white/2 static"
					style={{ fontSize: 'clamp(60px, 9vw, 120px)', marginLeft: '5%' }}
				>
					One Hundred Years of Solitude
				</div>
				<div
					className="deco-title text-white/2 static"
					style={{ fontSize: 'clamp(100px, 15vw, 200px)', marginLeft: '-1%' }}
				>
					A Tale of Two Cities
				</div>
				<div
					className="deco-title text-white/2 static"
					style={{ fontSize: 'clamp(70px, 11vw, 150px)', marginLeft: '8%' }}
				>
					Don Quixote
				</div>
			</div>

			<div className="relative z-10 max-w-4xl w-full flex flex-col items-start animate-fade-up [animation-delay:0.05s]">
				<div className="inline-flex items-center gap-2 text-accent font-mono text-xxs uppercase tracking-[0.14em] bg-accent/8 border border-accent/20 px-3 py-1.5 rounded-full mb-7 animate-fade-up [animation-delay:0.1s]">
					<div aria-hidden="true" className="size-1.5 rounded-full bg-accent" />
					{m.landing_hero_eyebrow()}
				</div>

				<h1 className="font-serif text-[clamp(2.5rem,6vw,4.5rem)]/[1.1] font-bold tracking-tight mb-6 animate-fade-up [animation-delay:0.18s]">
					<span className="block sm:whitespace-nowrap">
						{m.landing_hero_title_line1()}
					</span>
					<span className="block sm:whitespace-nowrap">
						{m.landing_hero_title_line2_before()}{' '}
						<em className="italic text-accent">
							{m.landing_hero_title_line2_highlight()}
						</em>
					</span>
				</h1>

				<p className="text-muted text-sm lg:text-base leading-[1.75] max-w-130 mb-10 animate-fade-up [animation-delay:0.26s]">
					{m.landing_hero_description()}
				</p>

				<div className="flex w-full items-center gap-3 flex-wrap animate-fade-up [animation-delay:0.34s]">
					{isAuthenticated ? (
						<Link
							to="/home"
							className={button({ size: 'lg', className: 'w-full sm:w-auto' })}
						>
							{m.landing_hero_cta_continue()}
							<LucideArrowRight className="size-4" />
						</Link>
					) : (
						<Link
							to="/login"
							className={button({ size: 'lg', className: 'w-full sm:w-auto' })}
						>
							{m.landing_hero_cta_start()}
							<LucideArrowRight className="size-4" />
						</Link>
					)}

					<a
						href="#preview"
						className={button({
							variant: 'ghost',
							size: 'lg',
							className: 'w-full sm:w-auto',
						})}
					>
						{m.landing_hero_cta_how()}
					</a>
				</div>

				<p className="mt-4 font-mono text-xs text-muted/50 tracking-wider animate-fade-up [animation-delay:0.4s]">
					{isAuthenticated
						? m.landing_hero_note_returning()
						: m.landing_hero_note_new()}
				</p>
			</div>

			<div
				aria-hidden="true"
				className="absolute bottom-4 sm:bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-fade-up [animation-delay:0.6s]"
			>
				<div className="w-px h-8 sm:h-10 bg-linear-to-b from-accent/80 to-transparent animate-pulse" />
			</div>
		</section>
	)
}

function PreviewSection() {
	const headerRef = useReveal()
	const windowRef = useReveal()

	const books = [
		{
			id: 'as-i-lay-dying',
			title: 'As I Lay Dying',
			sub: m.landing_preview_activity_reading(),
		},
		{
			id: 'lord-of-the-flies',
			title: 'Lord of the Flies',
			sub: m.landing_preview_activity_finished(),
		},
	]

	const metrics = [
		{
			id: 'pages',
			val: '148',
			color: 'text-accent',
			desc: m.landing_preview_metric_pages(),
		},
		{
			id: 'time',
			val: '2h 02m',
			color: 'text-accent2',
			desc: m.landing_preview_metric_time(),
		},
		{
			id: 'days',
			val: '7',
			color: 'text-text',
			desc: m.landing_preview_metric_days(),
		},
	]

	return (
		<section
			id="preview"
			className="py-25 px-5 sm:px-15 overflow-hidden relative"
		>
			<div
				aria-hidden="true"
				className="absolute top-0 left-0 right-0 h-px bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.12),transparent)]"
			/>
			<div ref={headerRef} className="reveal text-center mb-15 space-y-3">
				<p className="font-mono text-xs uppercase tracking-[0.14em] text-accent">
					{m.landing_preview_eyebrow()}
				</p>
				<h2 className="font-serif font-bold text-2xl sm:text-3xl lg:text-4xl leading-[1.2] tracking-tight">
					{m.landing_preview_title_before()}{' '}
					<em className="italic text-accent">
						{m.landing_preview_title_highlight()}
					</em>
				</h2>
			</div>

			<div
				aria-hidden="true"
				ref={windowRef}
				className="reveal max-w-240 mx-auto bg-surface border border-border2 rounded-2xl overflow-hidden shadow-[0_40px_100px_rgba(0,0,0,0.6),0_0_0_1px_rgba(255,255,255,0.04)]"
			>
				<div className="flex items-center justify-between p-4 px-5 bg-surface2 border-b border-border">
					<div className="flex gap-1.5">
						<div className="size-2.5 rounded-full bg-danger" />
						<div className="size-2.5 rounded-full bg-accent" />
						<div className="size-2.5 rounded-full bg-[#7dba8a]" />
					</div>

					<div className="bg-surface3 py-1 px-3 rounded-md font-mono text-muted text-xxs">
						mybooklist.site
					</div>

					<div className="w-13" />
				</div>

				<div className="grid md:grid-cols-[220px_1fr_200px] lg:grid-cols-[260px_1fr_240px] md:h-95 md:divide-x divide-border">
					<div className="py-5 px-4 overflow-hidden">
						<p className="font-mono text-[10px] uppercase tracking-widest text-muted mb-3">
							{m.landing_preview_bookshelf()}
						</p>

						<div className="relative bg-surface2 border border-border rounded-lg p-3 mb-4 overflow-hidden before:absolute before:top-0 before:left-0 before:right-0 before:h-[1.5px] before:bg-gradient-progress">
							<p className="font-mono text-[0.6rem] uppercase tracking-widest text-accent mb-2">
								{m.landing_preview_currently_reading()}
							</p>
							<div className="flex gap-2 items-start">
								<img
									src="/covers/hamlet.webp"
									alt={m.landing_cover_alt({ title: 'Hamlet' })}
									className="w-10 h-15 object-cover rounded-sm"
									loading="lazy"
								/>
								<div className="flex-1">
									<p className="font-serif text-xxs font-semibold mb-px">
										Hamlet
									</p>
									<p className="text-[0.6rem] text-muted mb-2">
										William Shakespeare
									</p>
									<div className="flex justify-between text-[0.6rem] text-muted mb-1">
										<span>
											{m.landing_preview_page_of({ current: 179, total: 330 })}
										</span>
										<span className="text-accent font-mono">54%</span>
									</div>
									<div className="h-0.5 bg-surface3 rounded-full overflow-hidden">
										<div className="h-full w-[54%] bg-gradient-progress" />
									</div>
								</div>
							</div>
						</div>

						<p className="font-mono text-[0.6rem] uppercase tracking-widest text-muted mb-1">
							{m.landing_preview_recent_activity()}
						</p>

						{books.map((book) => (
							<div
								key={book.id}
								className="flex gap-2 py-2 border-b border-border last:border-none"
							>
								<img
									src="/book-cover-sm.webp"
									alt=""
									className="w-8 h-12 rounded-sm object-cover"
									loading="lazy"
								/>

								<div className="space-y-2 mt-1">
									<p className="text-xs font-medium">{book.title}</p>
									<p className="font-mono text-xxs text-muted">{book.sub}</p>
								</div>
							</div>
						))}
					</div>

					<div className="py-5 px-4 overflow-hidden">
						<p className="font-mono text-[0.6rem] uppercase tracking-widest text-muted mb-3">
							{m.landing_preview_weekly_stats()}
						</p>

						<div className="grid grid-cols-3 md:grid-cols-2 lg:grid-cols-3 gap-2 lg:gap-3 mb-4 [&>*:last-child]:md:col-span-2 [&>*:last-child]:lg:col-span-1">
							{metrics.map((metric) => (
								<div
									key={metric.id}
									className="bg-surface2 border border-border rounded-lg p-2.5"
								>
									<p
										className={`lining-nums font-serif font-bold leading-none mb-1 ${metric.color} text-sm`}
									>
										{metric.val}
									</p>
									<p className="font-mono text-[0.55rem] text-muted uppercase tracking-wider">
										{metric.desc}
									</p>
								</div>
							))}
						</div>

						<div className="bg-surface2 border border-border rounded-lg p-3">
							<p className="font-mono text-[0.6rem] text-muted uppercase tracking-widest mb-2.5">
								{m.landing_preview_pages_per_day()}
							</p>
							<div className="flex items-end gap-1.5 h-12.5">
								{[38, 90, 55, 28, 62, 42, 35].map((h, i) => (
									<div
										// biome-ignore lint/suspicious/noArrayIndexKey: static data
										key={i}
										className={`flex-1 rounded-t-sm ${i === 1 ? 'bg-linear-to-b from-accent to-accent/60' : 'bg-linear-to-b from-accent2 to-accent2/50'}`}
										style={{ height: `${h}%` }}
									/>
								))}
							</div>
						</div>
					</div>

					<div className="py-5 px-4 overflow-hidden">
						<p className="font-mono text-[0.6rem] uppercase tracking-widest text-muted mb-0.5">
							{m.landing_preview_finished()}
						</p>

						{finishedBooks.map((book) => (
							<div
								key={book.title}
								className="flex gap-2.5 py-2.5 border-b border-border last:border-none items-start"
							>
								<img
									src={book.bookCover}
									alt={m.landing_cover_alt({ title: book.title })}
									className="w-9 h-13.5 rounded-sm object-cover"
									loading="lazy"
								/>

								<div>
									<p className="font-serif text-xs/[1.3] font-semibold mb-0.5">
										{book.title}
									</p>
									<p className="text-[0.58rem] text-muted mb-2">
										{book.author}
									</p>
									<p className="text-xs text-accent">{book.stars}</p>
								</div>
							</div>
						))}
					</div>
				</div>
			</div>
		</section>
	)
}

function FeaturesSection() {
	const headerRef = useReveal()
	const gridRef = useReveal()

	const features = [
		{
			id: 'library',
			icon: LucideLibrary,
			title: m.landing_feature_library_title(),
			desc: m.landing_feature_library_desc(),
			tag: m.nav_books(),
		},
		{
			id: 'sessions',
			icon: LucideTimer,
			title: m.landing_feature_sessions_title(),
			desc: m.landing_feature_sessions_desc(),
			tag: m.nav_activity(),
		},
		{
			id: 'stats',
			icon: LucideChartLine,
			title: m.landing_feature_stats_title(),
			desc: m.landing_feature_stats_desc(),
			tag: m.landing_feature_tag_dashboard(),
		},
		{
			id: 'goals',
			icon: LucideTarget,
			title: m.landing_feature_goals_title(),
			desc: m.landing_feature_goals_desc(),
			tag: m.landing_feature_tag_yearly(),
		},
		{
			id: 'privacy',
			icon: LucideLock,
			title: m.landing_feature_privacy_title(),
			desc: m.landing_feature_privacy_desc(),
			tag: m.landing_feature_tag_privacy(),
		},
		{
			id: 'pace',
			icon: LucideCompass,
			title: m.landing_feature_pace_title(),
			desc: m.landing_feature_pace_desc(),
			tag: m.landing_feature_tag_reading_speed(),
		},
	]

	return (
		<section
			id="features"
			className="py-25 px-5 sm:px-15 overflow-hidden relative"
		>
			<div
				aria-hidden="true"
				className="absolute top-0 left-0 right-0 h-px bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.12),transparent)]"
			/>

			<div ref={headerRef} className="reveal text-center mb-15 space-y-3">
				<p className="font-mono text-xs uppercase tracking-[0.14em] text-accent">
					{m.landing_features()}
				</p>
				<h2 className="font-serif font-bold text-2xl sm:text-3xl lg:text-4xl leading-[1.2] tracking-tight">
					{m.landing_features_title_before()}{' '}
					<em className="italic text-accent">
						{m.landing_features_title_highlight()}
					</em>
				</h2>
			</div>

			<div
				ref={gridRef}
				className="reveal max-w-240 mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-border border border-border rounded-2xl overflow-hidden"
			>
				{features.map((feature) => {
					const Icon = feature.icon
					return (
						<div
							key={feature.id}
							className="bg-bg p-8 transition-colors duration-200 hover:bg-surface group"
						>
							<div className="size-9 rounded-lg bg-accent/10 border border-accent/15 flex items-center justify-center mb-4 transition-colors group-hover:bg-accent/15">
								<Icon aria-hidden="true" className="size-4 text-accent" />
							</div>
							<h3 className="font-serif font-semibold tracking-[-0.01em] mb-3">
								{feature.title}
							</h3>
							<p className="text-sm/[1.7] text-muted">{feature.desc}</p>
							<span className="inline-block mt-3.5 font-mono text-[10px] uppercase tracking-[0.08em] text-accent border-b border-accent/30 pb-px">
								{feature.tag}
							</span>
						</div>
					)
				})}
			</div>
		</section>
	)
}

function QuoteSection() {
	const quoteMarkRef = useReveal()
	const quoteTextRef = useReveal()
	const quoteAuthorRef = useReveal()

	return (
		<section className="py-30 px-5 sm:px-15 text-center relative overflow-hidden">
			<div
				aria-hidden="true"
				className="w-200 h-100 absolute top-1/2 left-1/2 -translate-1/2 bg-[radial-gradient(ellipse_at_center,rgba(200,169,110,0.06)_0%,transparent_65%)] pointer-events-none"
			/>
			<blockquote>
				<p
					aria-hidden="true"
					ref={quoteMarkRef}
					className="reveal font-serif text-accent leading text-8xl/[0.5] mb-5"
				>
					"
				</p>
				<p
					ref={quoteTextRef}
					className="reveal max-w-2xl mx-auto font-serif italic text-xl lg:text-2xl leading-[1.6] text-text/75 mb-6"
				>
					{m.quote_reader_before()}{' '}
					<em className="font-normal not-italic text-accent">
						{m.quote_reader_highlight()}
					</em>{' '}
					{m.quote_reader_after()}
				</p>
				<footer
					ref={quoteAuthorRef}
					className="reveal flex items-center justify-center gap-3"
				>
					<div aria-hidden="true" className="w-6 h-px bg-accent/50" />
					<cite className="text-muted text-xs font-mono uppercase tracking-widest not-italic">
						George R. R. Martin
					</cite>
				</footer>
			</blockquote>
		</section>
	)
}

function CtaSection({ isAuthenticated }: { isAuthenticated: boolean }) {
	const eyebrowRef = useReveal()
	const titleRef = useReveal()
	const textRef = useReveal()
	const actionsRef = useReveal()
	const noteRef = useReveal()

	return (
		<section className="py-25 px-5 sm:px-15 border-t border-border flex flex-col items-center text-center relative overflow-hidden">
			<div
				aria-hidden="true"
				className="absolute -top-50 left-1/2 -translate-x-1/2 size-150 bg-[radial-gradient(ellipse_at_center,rgba(200,169,110,0.08)_0%,transparent_65%)] pointer-events-none"
			/>
			<p
				ref={eyebrowRef}
				className="reveal font-mono text-xs uppercase tracking-[0.14em] text-accent mb-4"
			>
				{isAuthenticated
					? m.landing_cta_eyebrow_returning()
					: m.landing_cta_eyebrow_new()}
			</p>
			<h2
				ref={titleRef}
				className="reveal max-w-140 font-serif font-bold text-3xl sm:text-4xl lg:text-5xl leading-[1.2] tracking-tight mb-4"
			>
				{isAuthenticated ? (
					<>
						{m.landing_cta_title_returning_line1()}
						<br />
						<em className="italic text-accent">
							{m.landing_cta_title_returning_highlight()}
						</em>
					</>
				) : (
					<>
						{m.landing_cta_title_new_line1()}
						<br />
						<em className="italic text-accent">
							{m.landing_cta_title_new_highlight()}
						</em>
					</>
				)}
			</h2>
			<p
				ref={textRef}
				className="reveal text-sm/[1.7] text-muted max-w-105 mb-10"
			>
				{isAuthenticated
					? m.landing_cta_text_returning()
					: m.landing_cta_text_new()}
			</p>

			<div
				ref={actionsRef}
				className="reveal flex flex-wrap items-center gap-3"
			>
				{isAuthenticated ? (
					<Link
						to="/home"
						className={button({ size: 'lg', className: 'w-full sm:w-auto' })}
					>
						{m.landing_cta_go_to_dashboard()}
						<LucideArrowRight className="size-4" />
					</Link>
				) : (
					<>
						<a
							href={getGoogleLoginUrl()}
							rel="nofollow"
							className={button({ size: 'lg', className: 'w-full sm:w-auto' })}
						>
							{m.landing_sign_in_with({ provider: 'Google' })}
							<LucideArrowRight className="size-4" />
						</a>

						<a
							href={getGithubLoginUrl()}
							rel="nofollow"
							className={button({
								variant: 'ghost',
								size: 'lg',
								className: 'w-full sm:w-auto',
							})}
						>
							{m.landing_sign_in_with({ provider: 'GitHub' })}
						</a>
					</>
				)}
			</div>

			{!isAuthenticated && (
				<p
					ref={noteRef}
					className="reveal mt-3.5 text-xxs text-muted/50 font-mono tracking-wider"
				>
					{m.landing_cta_note()}
				</p>
			)}
		</section>
	)
}

function FooterSection() {
	return (
		<footer className="py-8 px-5 sm:px-15 border-t border-border flex items-center justify-between flex-wrap gap-4">
			<div className="flex items-center gap-2 font-serif font-semibold text-muted">
				<div
					aria-hidden="true"
					className="size-6 bg-accent/40 rounded-sm flex items-center justify-center text-xxs text-bg font-bold"
				>
					M
				</div>
				MyBookList
			</div>

			<div className="flex gap-6 font-mono text-xs text-muted uppercase tracking-wider transition-colors">
				<Link to="/terms" className="hover:text-accent">
					{m.legal_terms()}
				</Link>
				<Link to="/privacy" className="hover:text-accent2">
					{m.legal_privacy()}
				</Link>
			</div>

			<p className="font-mono text-xs text-muted/40">&copy; 2026 MyBookList</p>
		</footer>
	)
}
