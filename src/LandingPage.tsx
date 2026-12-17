import Contact from "@/components/Contact";
import type { Locale } from "@/i18n/config";

const LandingPage = ({ locale = "en" }: { locale?: Locale }) => {
	return (
		<div className="min-h-screen bg-background">
			<Contact locale={locale} />
		</div>
	);
};

export default LandingPage;
