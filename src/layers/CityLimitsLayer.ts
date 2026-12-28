const [FeatureLayer, SimpleRenderer, SimpleFillSymbol, SimpleLineSymbol] =
	await $arcgis.import([
		"@arcgis/core/layers/FeatureLayer",
		"@arcgis/core/renderers/SimpleRenderer",
		"@arcgis/core/symbols/SimpleFillSymbol",
		"@arcgis/core/symbols/SimpleLineSymbol",
	] as const);

const renderer = new SimpleRenderer({
	symbol: new SimpleFillSymbol({
		style: "none",
		outline: new SimpleLineSymbol({
			color: "blue",
			style: "solid",
			width: 1,
		}),
	}),
});

/**
 * The city limits layer.
 */
export const cityLimitsLayer = new FeatureLayer({
	title: "City Limits",
	portalItem: {
		id: "69fcb668dc8d49ea8010b6e33e42a13a",
	},

	labelingInfo: [
		{
			labelExpression: "{CITY_DISSOLVE}",
		},
	],
	minScale: 1500000,
	renderer,
	visible: false,
	popupEnabled: false,
});
