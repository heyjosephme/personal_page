import assert from "node:assert/strict";
import test from "node:test";
import { fetchReadingList, toBook } from "../src/lib/neodb.ts";

const mark = (overrides = {}) => ({
	visibility: 0,
	created_time: "2026-11-01T00:00:00Z",
	comment_text: " Great. ",
	rating_grade: 9,
	tags: ["economics"],
	item: {
		title: "Example",
		url: "/book/abc",
		cover_image_url: "/m/item/cover.jpg",
		credits: [
			{ role: "author", name: "A. Writer" },
			{ role: "translator", name: "T. Lator" },
		],
	},
	...overrides,
});

test("maps a public mark to a book", () => {
	assert.deepEqual(toBook(mark()), {
		title: "Example",
		authors: ["A. Writer"],
		url: "https://neodb.social/book/abc",
		cover: "https://neodb.social/m/item/cover.jpg",
		rating: 5,
		comment: "Great.",
		markedAt: "2026-11-01T00:00:00Z",
		tags: ["economics"],
	});
});
test("hides followers-only and private marks", () => {
	assert.equal(toBook(mark({ visibility: 1 })), null);
	assert.equal(toBook(mark({ visibility: 2 })), null);
});
test("handles marks without rating, comment, or cover", () => {
	const book = toBook(
		mark({
			rating_grade: null,
			comment_text: null,
			item: {
				title: "Bare",
				url: "https://neodb.social/book/x",
				cover_image_url: null,
			},
		}),
	);
	assert.equal(book.rating, null);
	assert.equal(book.comment, null);
	assert.equal(book.cover, null);
	assert.deepEqual(book.authors, []);
});
test("fetches every page of each shelf with the token", async () => {
	const calls = [];
	const fetcher = async (url, init) => {
		calls.push({ url, auth: init.headers.Authorization });
		const { pathname, searchParams } = new URL(url);
		const page = Number(searchParams.get("page"));
		const pages = pathname.endsWith("/complete") ? 2 : 1;
		return Response.json({
			pages,
			data: [mark({ item: { ...mark().item, title: `${pathname}#${page}` } })],
		});
	};
	const list = await fetchReadingList("secret", fetcher);
	assert.equal(list.completed.length, 2);
	assert.equal(list.reading.length, 1);
	assert.equal(list.wantToRead.length, 1);
	assert.equal(calls.length, 4);
	assert.ok(calls.every((call) => call.auth === "Bearer secret"));
	assert.ok(calls.every((call) => call.url.includes("category=book")));
});
test("a failed request rejects instead of returning a partial list", async () => {
	const fetcher = async () => new Response("nope", { status: 401 });
	await assert.rejects(fetchReadingList("bad", fetcher), /HTTP 401/);
});
