import { type Locale, localePath } from "@/i18n/config";
import { ui } from "@/i18n/ui";

interface HeroProps {
	showAnimation?: boolean;
	locale?: Locale;
	hasPosts?: boolean;
}

const Hero = ({
	showAnimation = true,
	locale = "en",
	hasPosts = true,
}: HeroProps) => {
	const t = ui[locale];
	// Until a post is published in this language, lead with /now instead of an empty blog.
	const primary = hasPosts
		? { href: localePath(locale, "blog"), label: t.readBlog }
		: { href: localePath(locale, "now"), label: t.heroNow };
	return (
		<div className={showAnimation ? "animate-fade-in-up" : ""}>
			<h1 className="mb-6 text-5xl font-extrabold leading-tight tracking-tight text-foreground md:text-7xl">
				{t.heroTitle}
			</h1>

			<p className="px-0 mb-4 text-xl md:text-2xl lg:px-24 text-foreground/90 leading-relaxed">
				{t.heroWork}
			</p>

			<p className="px-0 mb-10 text-lg text-muted-foreground lg:px-24">
				{t.heroLocation}
			</p>

			<div className="flex items-center justify-center gap-3 text-lg">
				<a
					href={primary.href}
					className="text-foreground underline underline-offset-4 transition-colors hover:text-muted-foreground"
				>
					{primary.label}
				</a>
				<span aria-hidden="true" className="text-muted-foreground">
					·
				</span>
				<a
					href={localePath(locale, "about")}
					className="text-foreground underline underline-offset-4 transition-colors hover:text-muted-foreground"
				>
					{t.aboutMe}
				</a>
			</div>
		</div>
	);
};

export default Hero;
