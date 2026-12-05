import type { Locale } from "./config";

export const servicesText: Record<
	Locale,
	{
		heading: string;
		intro: string;
		items: { title: string; text: string }[];
		message: string;
	}
> = {
	en: {
		heading: "How I can help",
		intro:
			"I work with founders and small teams who need a product built, or someone to own the technical side.",
		items: [
			{
				title: "Fractional CTO",
				text: "For early founders without a technical lead. I make the technical calls, set up the stack, and take the product from 0 to 1 without burning the budget.",
			},
			{
				title: "Freelance development",
				text: "Full-stack web and mobile work in TypeScript: React, Next.js, NestJS, Hono, and React Native.",
			},
			{
				title: "LLM integration",
				text: "Adding LLM features that work well for users and stay cheap to run.",
			},
		],
		message: "or send me a message",
	},
	ja: {
		heading: "お手伝いできること",
		intro:
			"プロダクトを作りたい、あるいは技術面を任せられる人が必要な創業者や小さなチームと一緒に仕事をしています。",
		items: [
			{
				title: "フラクショナルCTO",
				text: "技術責任者のいない創業初期のチーム向け。技術的な判断と技術スタックの構築を担い、予算を抑えながらプロダクトを0から1へ進めます。",
			},
			{
				title: "フリーランス開発",
				text: "TypeScriptでのWeb・モバイルのフルスタック開発。React、Next.js、NestJS、Hono、React Nativeに対応します。",
			},
			{
				title: "LLMの組み込み",
				text: "ユーザーにとって使いやすく、運用コストも抑えたLLM機能を追加します。",
			},
		],
		message: "またはメッセージを送る",
	},
	"zh-cn": {
		heading: "我能提供的帮助",
		intro: "我与需要把产品做出来、或需要有人负责技术的创始人和小团队合作。",
		items: [
			{
				title: "Fractional CTO",
				text: "面向没有技术负责人的早期创始人。我负责技术决策、搭建技术栈，在控制预算的前提下把产品从 0 做到 1。",
			},
			{
				title: "自由职业开发",
				text: "使用 TypeScript 进行 Web 与移动端全栈开发：React、Next.js、NestJS、Hono 和 React Native。",
			},
			{
				title: "LLM 集成",
				text: "为产品加入好用、且运行成本低的 LLM 功能。",
			},
		],
		message: "或者给我留言",
	},
};
