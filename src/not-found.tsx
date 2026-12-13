import { Link } from '@tanstack/react-router'
import { LucideArrowLeft } from 'lucide-react'
import { button } from '#/components/ui/button'
import { Logo } from '#/components/ui/logo'
import { m } from './paraglide/messages'

export function NotFound() {
	const links = [
		{ label: m.nav_home(), to: '/home' },
		{ label: m.nav_books(), to: '/books' },
		{ label: m.nav_activity(), to: '/activity' },
	]

	return (
		<div className="h-dvh overflow-hidden flex flex-col">
			<header className="flex h-17 px-5 sm:px-10">
				<Logo />
			</header>
			<div className="w-full h-px bg-border" />

			<main className="relative flex-1 flex items-center justify-center overflow-hidden px-5 sm:px-0 animate-fade-up [animation-delay:0.1s]">
				<div
					aria-hidden="true"
					className="absolute top-[40%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-150 h-150 bg-[radial-gradient(ellipse,rgba(200,169,110,0.07)_0%,transparent_65%)] pointer-events-none"
				/>
				<p
					aria-hidden="true"
					className="absolute font-serif font-bold italic text-[clamp(160px,22vw,280px)] text-white/2.5 tracking-[-0.04em] select-none pointer-events-none leading-none top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap"
				>
					404
				</p>

				<div className="flex flex-col items-center text-center">
					<span className="font-mono uppercase text-accent text-xs tracking-[0.14em] mb-4">
						{m.not_found_eyebrow()}
					</span>
					<h1 className="font-serif font-bold tracking-tight text-2xl/loose lg:text-4xl/loose mb-3">
						{m.not_found_title()}
					</h1>
					<p className="text-sm/[1.7] text-muted max-w-85 mb-9">
						{m.not_found_description()}
					</p>

					<div className="flex flex-col sm:flex-row gap-3 justify-center w-full">
						<Link
							to="/home"
							className={button({ variant: 'primary', size: 'lg' })}
						>
							<LucideArrowLeft className="size-4" />
							{m.common_back_home()}
						</Link>

						<Link
							to="/books"
							className={button({ variant: 'ghost', size: 'lg' })}
						>
							{m.nav_books()}
						</Link>
					</div>

					<div
						aria-hidden="true"
						className="w-px h-10 bg-border my-8 mx-auto"
					/>

					<p className="font-mono text-muted uppercase text-xs tracking-widest mb-3">
						{m.not_found_where_to()}
					</p>

					<nav aria-label={m.not_found_nav_label()}>
						<ul className="flex gap-2 flex-wrap justify-center">
							{links.map(({ label, to }) => (
								<li key={to}>
									<Link
										to={to}
										className="p-[6px_12px] border border-border bg-surface text-xs text-muted transition-all rounded-full hover:border-accent/30 hover:text-accent"
									>
										{label}
									</Link>
								</li>
							))}
						</ul>
					</nav>
				</div>
			</main>
		</div>
	)
}
