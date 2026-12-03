// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import tailwindcss from '@tailwindcss/vite';
import { execFileSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { appendFile, readFile, readdir, rename, rm, writeFile } from 'node:fs/promises';
import social from './src/data/social.json' with { type: 'json' };
import { satteri } from '@astrojs/markdown-satteri';
import { factsPlugin } from './src/lib/facts.ts';

const repo = 'https://github.com/outflareai/outflare';

// Short links such as outflare.ai/x, one per profile in src/data/social.json,
// written to Cloudflare Pages' _redirects so the list lives in one place.
const shortLinks = {
	name: 'outflare-short-links',
	hooks: {
		'astro:build:done': async ({ dir }) => {
			const lines = social.profiles.flatMap((p) => [`/${p.short} ${p.url} 302`, `/${p.short}/ ${p.url} 302`]);
			await writeFile(new URL('_redirects', dir), `${lines.join('\n')}\n`);
		},
	},
};

// <lastmod> for each sitemap URL, so search engines can tell what changed.
// A page that states when it changed (dateModified in its JSON-LD: docs from
// git, Markdown pages from `updated`) uses that date. Other pages use the last
// commit to their route file and the data they are built from, and a section
// hub its newest page. With no date (no git history), the URL has no lastmod.
const gitDates = new Map();
function gitDate(file) {
	if (!gitDates.has(file)) {
		let date = '';
		try {
			if (existsSync(file)) date = execFileSync('git', ['log', '-1', '--format=%cI', '--', file], { encoding: 'utf8' }).trim();
		} catch {}
		gitDates.set(file, date);
	}
	return gitDates.get(file);
}
const newest = (dates) => dates.filter(Boolean).sort().at(-1) ?? '';
function sourceFiles(path) {
	const route = path.replace(/^\/|\/$/g, '');
	if (!route) return ['src/pages/index.astro', 'src/data/modules.ts', 'src/data/positioning.ts'];
	const [section, slug] = route.split('/');
	if (section === 'integrations') return slug ? ['src/pages/integrations/[id].astro', 'src/data/integrations.json'] : ['src/pages/integrations/index.astro', 'src/data/integrations.json'];
	if (section === 'playbooks') return slug ? ['src/pages/playbooks/[id].astro', 'src/data/playbooks.json'] : ['src/pages/playbooks/index.astro', 'src/data/playbooks.json'];
	if (route === 'docs/api/reference') return ['src/pages/docs/api/reference.astro', 'spec/openapi.yaml'];
	if (route === 'changelog') return ['src/pages/changelog/index.astro', 'src/data/changelog', 'src/data/releases.json'];
	const own = [`src/pages/${route}.astro`, `src/pages/${route}/index.astro`].filter((f) => existsSync(f));
	// A section hub such as /best/ is src/pages/[section]/index.astro.
	return own.length ? own : ['src/pages/[section]/index.astro'];
}
async function addLastmod(dir) {
	const file = new URL('sitemap.xml', dir);
	const xml = await readFile(file, 'utf8');
	const dates = new Map();
	for (const [, loc] of xml.matchAll(/<loc>([^<]+)<\/loc>/g)) {
		const path = new URL(loc).pathname;
		let html = '';
		try {
			html = await readFile(new URL(`.${path}index.html`, dir), 'utf8');
		} catch {}
		dates.set(loc, html.match(/"dateModified":"([^"]+)"/)?.[1] ?? '');
	}
	for (const [loc, date] of dates) {
		if (date) continue;
		const path = new URL(loc).pathname;
		const children = [...dates].filter(([l, d]) => d && l !== loc && new URL(l).pathname.startsWith(path) && path !== '/').map(([, d]) => d);
		dates.set(loc, newest([...sourceFiles(path).map(gitDate), ...children]));
	}
	const out = xml.replace(/<loc>([^<]+)<\/loc>/g, (tag, loc) => {
		const date = dates.get(loc);
		return date ? `${tag}<lastmod>${new Date(date).toISOString().slice(0, 10)}</lastmod>` : tag;
	});
	await writeFile(file, out);
}

// One sitemap at outflare.ai/sitemap.xml. Starlight's sitemap plugin writes
// sitemap-index.xml and sitemap-0.xml; this keeps the pages file as
// sitemap.xml, points Starlight's <link rel="sitemap"> at it, and redirects
// the old names to it. Runs after Starlight.
const sitemapFile = {
	name: 'outflare-sitemap-file',
	hooks: {
		'astro:build:done': async ({ dir }) => {
			const parts = (await readdir(dir)).filter((f) => /^sitemap-\d+\.xml$/.test(f));
			if (parts.length !== 1) throw new Error(`expected one sitemap file, found ${parts.length}`);
			await rename(new URL(parts[0], dir), new URL('sitemap.xml', dir));
			await rm(new URL('sitemap-index.xml', dir), { force: true });
			await addLastmod(dir);
			for (const f of await readdir(dir, { recursive: true })) {
				if (!f.endsWith('.html')) continue;
				const file = new URL(f, dir);
				const html = await readFile(file, 'utf8');
				if (html.includes('href="/sitemap-index.xml"')) await writeFile(file, html.replaceAll('href="/sitemap-index.xml"', 'href="/sitemap.xml"'));
			}
			await appendFile(new URL('_redirects', dir), '/sitemap-index.xml /sitemap.xml 301\n/sitemap-0.xml /sitemap.xml 301\n');
		},
	},
};

export default defineConfig({
	// Canonical URLs and the sitemap use https://outflare.ai; SITE_URL overrides it (for previews).
	site: process.env.SITE_URL || 'https://outflare.ai',
	trailingSlash: 'always',
	// Tailwind only styles the marketing pages (src/styles/marketing.css); the
	// docs keep Starlight's CSS mapped onto the same tokens.
	vite: { plugins: [tailwindcss()] },
	// Facts such as {{mcpTools}} in Markdown pages and docs (src/lib/facts.ts).
	markdown: { processor: satteri({ mdastPlugins: [factsPlugin] }) },
	integrations: [
		shortLinks,
		starlight({
			title: 'Outflare',
			// Keep in step with src/data/positioning.ts (the config can't import TypeScript).
			description:
				'Outflare is the open-source operating system for an online business: all your data in one place, AI agents do the work, you approve. One API and MCP.',
			logo: { light: './src/assets/logo-light.svg', dark: './src/assets/logo-dark.svg', alt: 'Outflare', replacesTitle: true },
			favicon: '/favicon.svg',
			social: [{ icon: 'github', label: 'GitHub', href: repo }],
			customCss: [
				'@fontsource-variable/geist',
				'@fontsource-variable/geist-mono',
				'./src/styles/tokens.css',
				'./src/styles/docs.css',
			],
			components: {
				ThemeProvider: './src/components/ThemeProvider.astro',
				ThemeSelect: './src/components/ThemeSelect.astro',
				SocialIcons: './src/components/HeaderLinks.astro',
				Head: './src/components/Head.astro',
			},
			expressiveCode: {
				themes: ['github-dark-default', 'github-light-default'],
				styleOverrides: {
					borderRadius: '0.75rem',
					borderColor: 'var(--border)',
					codeFontFamily: 'var(--font-mono)',
					uiFontFamily: 'var(--font-sans)',
				},
			},
			lastUpdated: true,
			head: [
				{ tag: 'link', attrs: { rel: 'alternate', type: 'text/plain', href: '/llms.txt', title: 'llms.txt' } },
				{ tag: 'link', attrs: { rel: 'icon', href: '/favicon.ico', sizes: '16x16 32x32 48x48' } },
				{ tag: 'link', attrs: { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' } },
				{ tag: 'link', attrs: { rel: 'manifest', href: '/site.webmanifest' } },
				{ tag: 'meta', attrs: { name: 'theme-color', content: '#0a0a0a' } },
				{ tag: 'meta', attrs: { property: 'og:image', content: 'https://outflare.ai/brand/social/outflare-social-1200x630.png' } },
				{ tag: 'meta', attrs: { property: 'og:image:width', content: '1200' } },
				{ tag: 'meta', attrs: { property: 'og:image:height', content: '630' } },
				// Keep in step with positioning.short in src/data/positioning.ts, which the marketing pages use.
				{ tag: 'meta', attrs: { property: 'og:image:alt', content: 'Outflare: run your company with AI agents' } },
				{ tag: 'meta', attrs: { name: 'twitter:image', content: 'https://outflare.ai/brand/social/outflare-social-1200x630.png' } },
			],
			sidebar: [
				{
					label: 'Start here',
					items: [
						{ label: 'Introduction', link: '/docs/' },
						{ label: 'Quickstart', link: '/docs/quickstart/' },
						{ label: 'Open source and Cloud', link: '/docs/project/open-source-and-cloud/' },
						{ label: 'Status and roadmap', link: '/docs/project/roadmap/' },
					],
				},
				{ label: 'Concepts', items: [{ autogenerate: { directory: 'docs/concepts' } }] },
				{ label: 'Self-hosting', items: [{ autogenerate: { directory: 'docs/self-hosting' } }] },
				{ label: 'Guides', items: [{ autogenerate: { directory: 'docs/guides' } }] },
				{ label: 'Integrations', items: [{ autogenerate: { directory: 'docs/integrations' } }] },
				{
					label: 'API',
					items: [
						{ label: 'Overview', link: '/docs/api/' },
						{ label: 'Authentication', link: '/docs/api/authentication/' },
						{ label: 'Webhooks', link: '/docs/api/webhooks/' },
						{ label: 'Logs', link: '/docs/api/logs/' },
						{ label: 'Test workspaces', link: '/docs/api/sandbox/' },
						{ label: 'Endpoint reference', link: '/docs/api/reference/' },
					],
				},
				{ label: 'SDK', items: [{ autogenerate: { directory: 'docs/sdk' } }] },
				{ label: 'Agents, MCP and CLI', items: [{ autogenerate: { directory: 'docs/agents' } }] },
				{
					label: 'Project',
					items: [
						{ label: 'Status and roadmap', link: '/docs/project/roadmap/' },
						{ label: 'Open source and Cloud', link: '/docs/project/open-source-and-cloud/' },
						{ label: 'Open source and licensing', link: '/docs/project/license/' },
						{ label: 'Contributing', link: '/docs/project/contributing/' },
						{ label: 'Security', link: '/docs/project/security/' },
						{ label: 'FAQ', link: '/docs/project/faq/' },
					],
				},
			],
		}),
		sitemapFile,
	],
});
