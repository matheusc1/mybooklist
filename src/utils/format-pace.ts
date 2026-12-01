export function formatPace(seconds: number) {
	const m = Math.floor(seconds / 60)
	const s = seconds % 60
	return s === 0 ? `${m} min` : `${m} min ${s} sec`
}
