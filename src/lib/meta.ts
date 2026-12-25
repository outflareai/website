// Meta descriptions that fit in a search result. Takes the description as
// sentences, most important first, and keeps as many whole sentences as fit
// in max characters. When even the first is too long, it drops clauses from
// its end, at commas, until it fits.
export function fitDescription(sentences: string[], max = 160) {
	let out = '';
	for (const s of sentences.map((s) => s.trim()).filter(Boolean)) {
		const next = out ? `${out} ${s}` : s;
		if (next.length > max) break;
		out = next;
	}
	if (out) return out;
	let first = sentences[0].trim().replace(/[.!?]$/, '');
	while (first.length > max - 1 && first.includes(',')) first = first.slice(0, first.lastIndexOf(','));
	first = first.replace(/,? and$/, '');
	return first.length > max - 1 ? `${first.slice(0, max - 1).replace(/\s+\S*$/, '')}.` : `${first}.`;
}

// Split text into sentences, for fitDescription.
export const sentences = (text: string) => text.split(/(?<=[.!?])\s+(?=[A-Z])/);
