import { features } from "@/config/features";
import { type Locale, localePath } from "@/i18n/config";
import { servicesText } from "@/i18n/services";
import { ui } from "@/i18n/ui";

const Services = ({ locale = "en" }: { locale?: Locale }) => {
	const text = servicesText[locale];
	return (
		<section className="px-4 pb-16 mx-auto max-w-5xl">
			<div className="text-center mb-10">
				<h2 className="mb-4 text-3xl font-bold">{text.heading}</h2>
				<p className="text-lg text-muted-foreground max-w-2xl mx-auto">
					{text.intro}
				</p>
			</div>
			<div className="grid gap-6 md:grid-cols-3">
				{text.items.map((item) => (
					<div key={item.title} className="rounded-xl border bg-card p-6">
						<h3 className="mb-2 text-lg font-semibold">{item.title}</h3>
						<p className="text-sm text-muted-foreground leading-relaxed">
							{item.text}
						</p>
					</div>
				))}
			</div>
			<div className="mt-8 flex flex-wrap items-center justify-center gap-4">
				{features.meet && (
					<a
						href={localePath(locale, "meet")}
						className="inline-flex items-center rounded-md bg-primary px-5 py-2.5 font-medium text-primary-foreground shadow-sm transition-colors hover:bg-primary/90"
					>
						{ui[locale].meet}
					</a>
				)}
				<a
					href={localePath(locale, "contact")}
					className="text-foreground underline underline-offset-4 transition-colors hover:text-muted-foreground"
				>
					{text.message}
				</a>
			</div>
		</section>
	);
};

export default Services;
