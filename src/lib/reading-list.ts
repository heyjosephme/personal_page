import { env } from "cloudflare:workers";
import { fetchReadingList, type ReadingList } from "./neodb";

// Synthetic Cache API key; never served as a real URL.
const CACHE_KEY = "https://heyjoseph.me/__cache/neodb-reading-list";
const FRESH_MS = 60 * 60 * 1000; // re-ask NeoDB at most once an hour
const KEEP_SECONDS = 7 * 24 * 60 * 60; // keep a stale copy as a fallback

export interface ReadingListResult {
	list: ReadingList | null;
	/** False when NEODB_TOKEN isn't set (.dev.vars locally, a Wrangler secret in production). */
	configured: boolean;
}

/** The reading list from NeoDB, cached for an hour; a stale copy is served if NeoDB is down. */
export async function getReadingList(): Promise<ReadingListResult> {
	const token = (env as { NEODB_TOKEN?: string }).NEODB_TOKEN;
	if (!token) return { list: null, configured: false };

	const cache = caches.default;
	let cached: ReadingList | null = null;
	try {
		const hit = await cache.match(CACHE_KEY);
		if (hit) cached = (await hit.json()) as ReadingList;
	} catch {
		// A broken cache entry is the same as a miss.
	}
	if (cached && Date.now() - Date.parse(cached.fetchedAt) < FRESH_MS) {
		return { list: cached, configured: true };
	}

	try {
		const list = await fetchReadingList(token);
		await cache.put(
			CACHE_KEY,
			new Response(JSON.stringify(list), {
				headers: {
					"content-type": "application/json",
					"cache-control": `max-age=${KEEP_SECONDS}`,
				},
			}),
		);
		return { list, configured: true };
	} catch (error) {
		console.error("NeoDB fetch failed", error);
		return { list: cached, configured: true };
	}
}
