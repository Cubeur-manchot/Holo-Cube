import Coloris from "https://cdn.jsdelivr.net/npm/@melloware/coloris@0.26.0/dist/esm/coloris.min.js";
import {Color, ColorCollection} from "./holoCubeLoader.js";

const colorSwatches = [...ColorCollection.aliases.values()].filter((_, index) => index % 2 === 0);

const colorPickerInputs = document.querySelectorAll("input.color-picker");

for (const input of colorPickerInputs) {
	input.value = new Color(input.getAttribute("data-initial-color")).getRgbHex();
}

Coloris.init();
Coloris({
	el: "input.color-picker",
	alpha: true,
	formatToggle: true,
	swatches: colorSwatches
});

for (const input of colorPickerInputs) {
	input.parentElement.dataset.face = input.dataset.face;
	input.tabIndex = -1; /* prevent inputs from getting focused with keyboard navigation, the button must be focused instead */
}
