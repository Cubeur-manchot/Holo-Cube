const isLocal = ["localhost", "127.0.0.1"].includes(window.location.hostname);

export const {Color, ColorCollection} = await import(isLocal
	? "../algorithm/index.js"
	: "https://cubeur-manchot.github.io/Holo-Cube/bundles/holo-cube-algorithm.module.js");
