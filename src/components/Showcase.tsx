import { projects, showcaseText } from "@/data/projects";
import type { Locale } from "@/i18n/config";

const cardClass = "flex flex-col rounded-xl border bg-card p-6";

const Showcase = ({ locale = "en" }: { locale?: Locale }) => {
	const text = showcaseText[locale];
	return (
		<section className="px-4 pb-16 mx-auto max-w-5xl">
			<div className="text-center mb-10">
				<h2 className="mb-4 text-3xl font-bold">{text.heading}</h2>
				<p className="text-lg text-muted-foreground max-w-2xl mx-auto">
					{text.intro}
				</p>
			</div>
			<div className="grid gap-6 md:grid-cols-3">
				{projects.map((project) => {
					const copy = project.copy[locale];
					const body = (
						<>
							<p className="mb-2 text-xs text-muted-foreground">
								{copy.status}
							</p>
							<h3 className="mb-2 text-lg font-semibold">{project.name}</h3>
							<p className="flex-1 text-sm text-muted-foreground leading-relaxed">
								{copy.text}
							</p>
							{project.link && (
								<p className="mt-4 text-sm underline underline-offset-4 group-hover:text-muted-foreground">
									{text[project.link.kind]} →
								</p>
							)}
						</>
					);
					return project.link ? (
						<a
							key={project.id}
							href={project.link.url}
							target="_blank"
							rel="noopener noreferrer"
							className={`group ${cardClass} transition-all hover:border-primary/50 hover:shadow-lg`}
						>
							{body}
						</a>
					) : (
						<div key={project.id} className={cardClass}>
							{body}
						</div>
					);
				})}
			</div>
		</section>
	);
};

export default Showcase;
