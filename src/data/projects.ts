import type { Locale } from "@/i18n/config";

// Single source of truth for the homepage "What I'm building" section.
// Facts that don't depend on language sit on the project; everything a
// visitor reads is translated per locale.
export interface Project {
	id: string;
	name: string;
	/** Public link, or omitted while there is nothing public to point at. */
	link?: { url: string; kind: "website" | "github" };
	copy: Record<Locale, { status: string; text: string }>;
}

export const projects: Project[] = [
	{
		id: "koe",
		name: "Koe",
		link: { url: "https://koe.heyjoseph.me", kind: "website" },
		copy: {
			en: {
				status: "Co-founder · Private testing",
				text: "An AI voice companion that calls your elderly parents every day in your own cloned voice, and tells you whether they picked up.",
			},
			ja: {
				status: "共同創業 · 非公開テスト中",
				text: "あなたの声をクローンしたAIが、高齢の親に毎日電話をかける音声コンパニオン。電話に出たかどうかも知らせます。",
			},
			"zh-cn": {
				status: "联合创始人 · 内部测试中",
				text: "用你克隆的声音每天给年迈父母打电话的 AI 语音陪伴应用，并告诉你他们是否接听。",
			},
		},
	},
	{
		// Codename "freemon" (the repo name); the public brand is NorenBooks.
		id: "norenbooks",
		name: "NorenBooks",
		link: { url: "https://github.com/heyjosephme/freemon", kind: "github" },
		copy: {
			en: {
				status: "Open source · In development",
				text: "Bookkeeping and tax filing for freelancers and small businesses in Japan: double-entry books, invoices, and the yearly tax return. The web app is the main product, with a mobile app and landing page to follow.",
			},
			ja: {
				status: "オープンソース · 開発中",
				text: "日本のフリーランスや小規模事業者のための記帳・税務申告アプリ。複式簿記、請求書、毎年の確定申告に対応します。中心はWebアプリで、モバイルアプリとランディングページも準備中です。",
			},
			"zh-cn": {
				status: "开源 · 开发中",
				text: "面向日本自由职业者和小微企业的记账与报税应用：复式记账、发票，以及每年的确定申告。主体是 Web 应用，移动应用和落地页也在准备中。",
			},
		},
	},
	{
		id: "keio-tsushin",
		name: "Keio Tsushin",
		link: {
			url: "https://github.com/heyjosephme/keio-tsushin",
			kind: "github",
		},
		copy: {
			en: {
				status: "Personal project · Open source",
				text: "A course planner and credit tracker for Keio University's distance learning program. I built it for my own degree.",
			},
			ja: {
				status: "個人プロジェクト · オープンソース",
				text: "慶應義塾大学 通信教育課程のための履修計画・単位管理ツール。自分の学位取得のために作りました。",
			},
			"zh-cn": {
				status: "个人项目 · 开源",
				text: "面向庆应义塾大学通信教育课程的选课规划与学分管理工具，为我自己的学位而做。",
			},
		},
	},
];

export const showcaseText: Record<
	Locale,
	{ heading: string; intro: string; website: string; github: string }
> = {
	en: {
		heading: "What I'm building",
		intro:
			"Still in the works, none of them finished: here's where each one stands.",
		website: "Website",
		github: "GitHub",
	},
	ja: {
		heading: "いま作っているもの",
		intro: "どれもまだ開発の途中です。それぞれの現在地を載せています。",
		website: "Webサイト",
		github: "GitHub",
	},
	"zh-cn": {
		heading: "我正在做的项目",
		intro: "这些项目都还在进行中，这里写的是各自目前的阶段。",
		website: "网站",
		github: "GitHub",
	},
};
