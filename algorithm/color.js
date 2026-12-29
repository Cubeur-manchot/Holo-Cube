// Defines all known colors.

class ColorCollection {
	static transparent = "#00000000";
	static blank       = "#404040";
	static white       = "#FFFFFF";
	static black       = "#000000";
	static green       = "#00D800";
	static red         = "#FF0000";
	static yellow      = "#FFFF00";
	static orange      = "#FF7F00";
	static blue        = "#0000FF";
	static grey        = "#999999";
	static lightGreen  = "#77EE00";
	static purple      = "#8811FF";
	static lightYellow = "#FFFFBB";
	static lightBlue   = "#88DDFF";
	static brown       = "#FF8833";
	static pink        = "#FF99FF";
	static aliases = new Map([
		["white",       ColorCollection.white],       ["w",  ColorCollection.white],
		["green",       ColorCollection.green],       ["g",  ColorCollection.green],
		["red",         ColorCollection.red],         ["r",  ColorCollection.red],
		["yellow",      ColorCollection.yellow],      ["y",  ColorCollection.yellow],
		["blue",        ColorCollection.blue],        ["b",  ColorCollection.blue],
		["orange",      ColorCollection.orange],      ["o",  ColorCollection.orange],
		["transparent", ColorCollection.transparent], ["t" , ColorCollection.transparent],
		["blank",       ColorCollection.blank],       ["bk", ColorCollection.blank],
		["black",       ColorCollection.black],       ["bl", ColorCollection.black],
		["purple",      ColorCollection.purple],      ["pu", ColorCollection.purple],
		["grey",        ColorCollection.grey],        ["gy", ColorCollection.grey],
		["lightGreen",  ColorCollection.lightGreen],  ["lg", ColorCollection.lightGreen],
		["lightYellow", ColorCollection.lightYellow], ["ly", ColorCollection.lightYellow],
		["lightBlue",   ColorCollection.lightBlue],   ["lb", ColorCollection.lightBlue],
		["brown",       ColorCollection.brown],       ["br", ColorCollection.brown],
		["pink",        ColorCollection.pink],        ["pi", ColorCollection.pink],
	]);
}

// Represents the information of a color, including opacity.

class Color {
	static checkFormat = colorString => new Color(colorString).isValid();
	static #isKnownColor = colorString => ColorCollection.aliases.has(colorString);
	static #getKnownColorHex = colorString => ColorCollection.aliases.get(colorString);
	static #isHex = colorString => /^#[0-9a-f]{6}(?:[0-9a-f]{2})?$/i.test(colorString);
	static #isRgb = colorString => /^rgba?\( *\d+ *, *\d+ *, *\d+ *(?:, *[0-1](?:\.\d+) *)?\)$/.test(colorString);
	static equals = (colorString1, colorString2) => {
		const color1 = new Color(colorString1);
		const color2 = new Color(colorString2);
		return color1.isValid() && color2.isValid() && color1.r === color2.r && color1.g === color2.g && color1.b === color2.b && color1.a === color2.a;
	};
	static blank = Object.freeze(new Color("blank"));
	constructor(colorString) {
		if (Color.#isKnownColor(colorString)) {
			this.#setFromHex(Color.#getKnownColorHex(colorString));
		} else if (Color.#isHex(colorString)) {
			this.#setFromHex(colorString);
		} else if (Color.#isRgb(colorString)) {
			this.#setFromRgb(colorString);
		}
	}
	isValid() {
		return this.r >= 0 && this.r <= 255
			&& this.g >= 0 && this.g <= 255
			&& this.b >= 0 && this.b <= 255
			&& this.a >= 0 && this.a <= 1;
	}
	getAlpha() {
		return this.a;
	}
	getRgbHex() {
		return `#${this.r.toString(16).padStart(2, "0")}${this.g.toString(16).padStart(2, "0")}${this.b.toString(16).padStart(2, "0")}${this.a === 1 ? "" : Math.round(this.a * 255).toString(16).padStart(2, "0")}`;
	}
	#setFromHex(colorString) {
		this.r = parseInt(colorString.slice(1, 3), 16);
		this.g = parseInt(colorString.slice(3, 5), 16);
		this.b = parseInt(colorString.slice(5, 7), 16);
		this.a = colorString.length === 9 ? parseInt(colorString.slice(7), 16) / 255 : 1;
	}
	#setFromRgb(colorString) {
		const [r, g, b, a = 1] = colorString.match(/\d+(\.\d+)?/g)
		this.r = parseInt(r);
		this.g = parseInt(g);
		this.b = parseInt(b);
		this.a = parseFloat(a);
	}
}

export {Color, ColorCollection};
