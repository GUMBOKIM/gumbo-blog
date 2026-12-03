import type { APIContext } from 'astro';
import type { CollectionEntry } from 'astro:content';
import { CATEGORIES, type Category } from '../categories';
import { AUTHOR, GITHUB_URL, SITE_TITLE, getPosts, localize, postSlug, type Locale } from '../i18n';

// llms.txt (https://llmstxt.org): a plain index of the site for language models, rebuilt from the post list.

const CATEGORY_NAMES: Record<Category, string> = {
	dev: 'Development',
	life: 'Life',
	useless: 'Useless interactive UI series',
};

function line(site: URL, locale: Locale, post: CollectionEntry<'blog'>) {
	const url = new URL(localize(locale, `/posts/${postSlug(post)}/`), site);
	const date = post.data.date.toISOString().slice(0, 10);
	const desc = post.data.description ? `: ${post.data.description}` : '';
	return `- [${post.data.title}](${url}) (${date})${desc}`;
}

async function section(site: URL, locale: Locale, heading: string) {
	const posts = await getPosts(locale);
	return CATEGORIES.map((category) => {
		const items = posts.filter((p) => p.data.category === category);
		if (!items.length) return '';
		return `## ${heading} · ${CATEGORY_NAMES[category]}\n\n${items.map((p) => line(site, locale, p)).join('\n')}\n`;
	})
		.filter(Boolean)
		.join('\n');
}

export async function GET(context: APIContext) {
	const site = context.site!;
	const body = `# ${SITE_TITLE}

> Personal blog by ${AUTHOR} (Daehee Kim), a full-stack developer in Korea. Posts on web frontend, browsers, infrastructure and small side projects, written in Korean with English translations.

- About: ${new URL('/about/', site)} (Korean), ${new URL('/en/about/', site)} (English)
- GitHub: ${GITHUB_URL}
- RSS: ${new URL('/rss.xml', site)} (Korean), ${new URL('/en/rss.xml', site)} (English)

${await section(site, 'ko', '한국어')}
${await section(site, 'en', 'English')}`;
	return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
