import type { SourcesHandler } from "@arcgis/core/widgets/Search/types";

const LocatorSearchSource = await $arcgis.import(
	"@arcgis/core/widgets/Search/LocatorSearchSource",
);

const Collection = await $arcgis.import("@arcgis/core/core/Collection.js")

/**
 * Retrieves the search sources for the application.
 * @returns An array containing the {@link LocatorSearchSource} for WA location search.
 */
const getSearchSources: SourcesHandler = (options) => {
	const waLocationSearchSource = new LocatorSearchSource({
		// Use the WSDOT Customized view of the Geocoder
		url: "https://utility.arcgis.com/usrsvcs/servers/a86fa8aeabdd470792022a8ef959afb6/rest/services/World/GeocodeServer",
		name: "ArcGIS World Geocode Service",
		locationType: "street",
		// Probably don't need to specify US since an extent is already specified in the view
		// that the URL points to, but shouldn't harm anything.
		countryCode: "US",
		suggestionsEnabled: true,
		// Show a graphic for the location, zoom to it, and open its popup.
		popupEnabled: true,
		autoNavigate: true,
		resultGraphicEnabled: true,
		placeholder: "Find address or place",
		singleLineFieldName: "SingleLine",
	});

	return new Collection([waLocationSearchSource]);
}

/**
 * Dynamically imports the "Search" widget module and creates a Search widget.
 * @param view - The map or scene view.
 * @returns A Search widget.
 */
export function setupSearch() {
	const searchElement = document.querySelector("arcgis-search");
	if (!searchElement) {
		throw TypeError("Could not find arcgis-search element");
	}
	// Override the default sources with one restricted to WA
	searchElement.includeDefaultSourcesDisabled = getSearchSources;
	searchElement.disabled = false;
}

export default setupSearch;
