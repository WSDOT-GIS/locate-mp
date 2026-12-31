// import type { SourcesHandler } from "@arcgis/core/widgets/Search/types";

const LocatorSearchSource = await $arcgis.import(
	"@arcgis/core/widgets/Search/LocatorSearchSource",
);

// const Collection = await $arcgis.import("@arcgis/core/core/Collection.js");

const waLocationSearchSource = new LocatorSearchSource({
	// Use the WSDOT Customized view of the Geocoder
	url: "https://utility.arcgis.com/usrsvcs/servers/a86fa8aeabdd470792022a8ef959afb6/rest/services/World/GeocodeServer",
	name: "WA - ArcGIS World Geocode Service",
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


// // This is the documented way, but doesn't work in older versions.
// /**
//  * Retrieves the search sources for the application.
//  * @returns An array containing the {@link LocatorSearchSource} for WA location search.
//  */
// const getSearchSources: SourcesHandler = function (this, options) {
// 	/* __PURE__ */ console.debug(getSearchSources.name, {"this": this, options})
// 	return new Collection([waLocationSearchSource]);
// };

/**
 * Dynamically imports the "Search" widget module and creates a Search widget.
 * @param view - The map or scene view.
 * @returns A Search widget.
 * @throws {TypeError} if arcgis-search element cannot be found.
 */
export function setupSearch() {
	// Find the arcgis-search element in the document.
	const searchElement = document.querySelector("arcgis-search");
	// Throw an error if the element cannot be found.
	if (!searchElement) {
		throw TypeError("Could not find arcgis-search element");
	}
	
	// // Setting this property to a function is the documented way of doing this, but doesn't work in older versions of API.
	// searchElement.includeDefaultSourcesDisabled = getSearchSources;

	// Override the default sources with one restricted to WA
	searchElement.sources.add(waLocationSearchSource);

	searchElement.addEventListener("arcgisReady", function(this, event) {
		/* __PURE__ */ console.debug("arcgis-search arcgisReady event", {"this": this, event})
	})

}

export default setupSearch;
