// NeoDB (https://neodb.social) shelf client. Pure fetch + mapping so it can be
// unit-tested in Node; the Worker-side caching lives in reading-list.ts.

export const NEODB_BASE = "https://neodb.social";

const PAGE_SIZE = 50;
const MAX_PAGES = 10;

type Shelf = "wishlist" | "progress" | "complete";

interface NeoDBMark {
	visibility: number;
	created_time: string;
	comment_text: string | null;
	rating_grade: number | null;
	tags: string[];
	item: {
		title: string;
		url: string;
		cover_image_url: string | null;
		credits?: { role: string; name: string }[];
	};
}

interface NeoDBPage {
	data: NeoDBMark[];
	pages: number;
}

export interface Book {
	title: string;
	authors: string[];
	url: string;
	cover: string | null;
	/** 1–5 stars (NeoDB grades are 1–10). */
	rating: number | null;
	comment: string | null;
	markedAt: string;
	tags: string[];
}

export interface ReadingList {
	reading: Book[];
	completed: Book[];
	wantToRead: Book[];
	fetchedAt: string;
}

/** The token also returns followers-only and private marks; only public ones (0) are shown. */
export function toBook(mark: NeoDBMark): Book | null {
	if (mark.visibility !== 0) return null;
	const { item } = mark;
	return {
		title: item.title,
		authors: (item.credits ?? [])
			.filter((credit) => credit.role === "author")
			.map((credit) => credit.name),
		url: new URL(item.url, NEODB_BASE).href,
		cover: item.cover_image_url
			? new URL(item.cover_image_url, NEODB_BASE).href
			: null,
		rating: mark.rating_grade ? Math.round(mark.rating_grade / 2) : null,
		comment: mark.comment_text?.trim() || null,
		markedAt: mark.created_time,
		tags: mark.tags,
	};
}

async function fetchShelf(
	token: string,
	shelf: Shelf,
	fetcher: typeof fetch,
): Promise<Book[]> {
	const books: Book[] = [];
	for (let page = 1; page <= MAX_PAGES; page++) {
		const url = `${NEODB_BASE}/api/me/shelf/${shelf}?category=book&page=${page}&page_size=${PAGE_SIZE}`;
		const response = await fetcher(url, {
			headers: { Authorization: `Bearer ${token}`, Accept: "application/json" },
		});
		if (!response.ok) {
			throw new Error(`NeoDB ${shelf} shelf: HTTP ${response.status}`);
		}
		const body = (await response.json()) as NeoDBPage;
		for (const mark of body.data) {
			const book = toBook(mark);
			if (book) books.push(book);
		}
		if (page >= body.pages) break;
	}
	return books;
}

export async function fetchReadingList(
	token: string,
	fetcher: typeof fetch = fetch,
): Promise<ReadingList> {
	const [reading, completed, wantToRead] = await Promise.all([
		fetchShelf(token, "progress", fetcher),
		fetchShelf(token, "complete", fetcher),
		fetchShelf(token, "wishlist", fetcher),
	]);
	return {
		reading,
		completed,
		wantToRead,
		fetchedAt: new Date().toISOString(),
	};
}
