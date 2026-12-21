import { defineFacet, Translations } from "@earendil-works/pi-roam/v1";
import { appView, ComputerIcon } from "@earendil-works/pi-roam/v1/web";
import { Office } from "./office.tsx";
import { officePlugin } from "./plugin.ts";

const words = officePlugin.messages({ en: { title: "Agent Office" } });

export default defineFacet((_host, self) => {
	self.contribute(Translations, words.translations);
	appView(self, {
		id: officePlugin.app("app"),
		title: words.message("title"),
		icon: ComputerIcon,
		component: Office,
	});
});
