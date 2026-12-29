import { beforeAll, vi } from "vitest";
import * as elc from "../src/elc";
import { milepostsUrl } from "../src/milepost-info";
import minMaxSrmpFeatureSet from "./milepost-info-sample.json";
import routes from "./routes.json";

const location = {
	Arm: 0,
	ArmCalcReturnCode: 0,
	ArmCalcReturnMessage: null,
	Back: false,
	Decrease: false,
	Id: 0,
	RealignmentDate: "1/1/2019",
	ReferenceDate: "12/31/2022",
	ResponseDate: "12/31/2022",
	Route: "005",
	Srmp: 0,
};

// The second pass has geometry but no angle, distance or event point.
// The caller must preserve those fields from the nearest-route response.
const geometry = {
	__type: "Point:#Wsdot.Geometry.Contracts",
	spatialReference: { wkid: 2927 },
	x: 1083893.18192406,
	y: 111526.88500547409,
};

async function fetchFixture(input: RequestInfo | URL, init?: RequestInit) {
	const request = new Request(input, init);
	const url = new URL(request.url);
	const params = url.searchParams;
	const endpoint = url.origin + url.pathname;

	if (request.method !== "GET" || params.get("f") !== "json") {
		throw new Error(`Unexpected request: ${request.method} ${request.url}`);
	}

	switch (endpoint) {
		case milepostsUrl:
			return Response.json(minMaxSrmpFeatureSet);
		case elc.defaultRoutesUrl:
			return Response.json(routes);
		case new URL(elc.defaultFindNearestUrl).href:
			if (
				params.get("coordinates") === "[1083893.182,111526.885]" &&
				params.get("inSR") === "2927" &&
				params.get("routeFilter") === "LIKE '005%'"
			) {
				return Response.json([
					{
						...location,
						Angle: 155.47073472103284,
						Distance: 0,
						EventPoint: { x: 1083893.182, y: 111526.885 },
					},
				]);
			}
			break;
		case new URL(elc.defaultFindUrl).href: {
			const locations = JSON.parse(params.get("locations") ?? "[]");
			if (locations.length !== 1) break;
			if (locations[0].Route === "020SP") {
				return Response.json([
					{ ArmCalcReturnCode: 1, ArmCalcReturnMessage: "Route not found" },
				]);
			}
			if (locations[0].Route === location.Route) {
				return Response.json([{ ...location, RouteGeometry: geometry }]);
			}
			break;
		}
	}

	throw new Error(`No fixture for ${request.url}`);
}

beforeAll(() => {
	const mock = vi.spyOn(globalThis, "fetch").mockImplementation(fetchFixture);
	return () => mock.mockRestore();
});
