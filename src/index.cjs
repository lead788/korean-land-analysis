'use strict';

const { ApickError, request, pollUntilDone } = require('./client.cjs');

const OPS = {
	getLandInfo: { path: "/rest/land_info", method: "POST" },
	analyzeParcelSite: { path: "/rest/geocode", method: "POST" },
};

/** 토지 종합 분석 */
function getLandInfo(input, options) {
	return request(OPS.getLandInfo, input, options);
}

/** 주소·필지 입지 분석 */
function analyzeParcelSite(input, options) {
	return request(OPS.analyzeParcelSite, input, options);
}

function createClient(defaults) {
	const base = defaults || {};
	function bind(fn) { return function (input, options) { return fn(input, Object.assign({}, base, options)); }; }
	return {
		getLandInfo: bind(getLandInfo),
		analyzeParcelSite: bind(analyzeParcelSite),
	};
}

module.exports = getLandInfo;
module.exports.default = getLandInfo;
Object.assign(module.exports, { getLandInfo, analyzeParcelSite, createClient, ApickError });
