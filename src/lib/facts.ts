// Facts from src/data/project.ts that Markdown can't import. A page or doc
// writes {{mcpTools}}; the frontmatter is filled in by the pages schema
// (src/content.config.ts), the body by factsPlugin (astro.config.mjs) and the
// Markdown copies for agents by toMarkdown (src/lib/markdown.ts).
import { mcpTools } from '../data/project';

const facts: Record<string, string> = {
	mcpTools,
};

export function fillFacts(text: string) {
	// Other {{...}} in the docs, such as template variables, stay as written.
	return text.replace(/\{\{(\w+)\}\}/g, (token, name: string) => facts[name] ?? token);
}

// Markdown plugin for Astro's Sätteri processor (astro.config.mjs): fills
// facts in the text and inline code of rendered pages and docs.
const fill = (node: { value: string }) => (node.value.includes('{{') ? { ...node, value: fillFacts(node.value) } : undefined);
export const factsPlugin = {
	name: 'outflare-facts',
	text: fill,
	inlineCode: fill,
};
