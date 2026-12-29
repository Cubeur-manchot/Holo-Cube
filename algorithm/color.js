// Defines all known colors.

class ColorCollection {
	static transparent = "#00000000";
	static blank       = "#404040FF";
	static white       = "#FFFFFFFF";
	static black       = "#000000FF";
	static green       = "#00D800FF";
	static red         = "#FF0000FF";
	static yellow      = "#FFFF00FF";
	static orange      = "#FF7F00FF";
	static blue        = "#0000FFFF";
	static grey        = "#999999FF";
	static lightGreen  = "#77EE00FF";
	static purple      = "#8811FFFF";
	static lightYellow = "#FFFFBBFF";
	static lightBlue   = "#88DDFFFF";
	static brown       = "#FF8833FF";
	static pink        = "#FF99FFFF";
	static aliases = new Map([
		["white",       ColorCollection.white],       ["w ", ColorCollection.white],
		["green",       ColorCollection.green],       ["g ", ColorCollection.green],
		["red",         ColorCollection.red],         ["r ", ColorCollection.red],
		["yellow",      ColorCollection.yellow],      ["y ", ColorCollection.yellow],
		["blue",        ColorCollection.blue],        ["b ", ColorCollection.blue],
		["orange",      ColorCollection.orange],      ["o ", ColorCollection.orange],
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
	static isKnownColor = colorString => {
		return ColorCollection.aliases.has(colorString);
	};
	static getKnownColorString = color =>
		ColorCollection.get(color.getRgbHex8());
	static checkFormat = colorString => {
		return Color.isHex6(colorString)
			|| Color.isHex8(colorString)
			|| Color.isHex3(colorString)
			|| Color.isRgb(colorString)
			|| Color.isRgba(colorString)
			|| Color.isKnownColor(colorString);
	};
	static isHex6 = colorString => {
		return /^#[0-9a-f]{6}$/i.test(colorString);
	};
	static isHex8 = colorString => {
		return /^#[0-9a-f]{8}$/i.test(colorString);
	};
	static isHex3 = colorString => {
		return /^#[0-9a-f]{3}$/i.test(colorString);
	};
	static isRgb = colorString => {
		if(!/^rgb\( *\d+ *, *\d+ *, *\d+ *\)$/.test(colorString)) {
			return false;
		}
		for (let rgbValue of colorString.match(/\d+/)) {
			if (parseInt(rgbValue) > 255) {
				return false;
			}
		}
		return true;
	};
	static isRgba = colorString => {
		if(!/^rgba\( *\d+ *, *\d+ *, *\d+ *, *([0-1]|0?\.\d+) *\)$/.test(colorString)) {
			return false;
		}
		let rgbValues = colorString.replace(/ /g, "").replace(/^.*\(/, "").replace(")", "").split(",");
		for (let rgbIndex of [0, 1, 2]) {
			if (parseInt(rgbValues[rgbIndex]) > 255) {
				return false;
			}
		}
		return true;
	};
	static blank = new Color("blank");
	constructor(colorString) {
		if (Color.isHex6(colorString)) {
			this.setFromRgbHex6(colorString);
		} else if (Color.isHex8(colorString)) {
			this.setFromRgbHex8(colorString);
		} else if (Color.isHex3(colorString)) {
			this.setFromRgbHex3(colorString);
		} else if (Color.isRgb(colorString)) {
			this.setFromRgb(colorString);
		} else if (Color.isRgba(colorString)) {
			this.setFromRgba(colorString);
		} else if (Color.isKnownColor(colorString)) {
			this.setFromRgbHex8(ColorCollection.aliases.get(colorString));
		}
	};
	setFromRgbHex6 = rgbHex6 => {
		this.r = parseInt(rgbHex6.substr(1, 2), 16);
		this.g = parseInt(rgbHex6.substr(3, 2), 16);
		this.b = parseInt(rgbHex6.substr(5, 2), 16);
		this.a = 1;
	};
	getRgbHex6 = () => {
		return "#"
			+ (this.r <= 15 ? "0" : "") + this.r.toString(16)
			+ (this.g <= 15 ? "0" : "") + this.g.toString(16)
			+ (this.b <= 15 ? "0" : "") + this.b.toString(16);
	};
	setFromRgbHex8 = rgbHex8 => {
		this.r = parseInt(rgbHex8.substr(1, 2), 16);
		this.g = parseInt(rgbHex8.substr(3, 2), 16);
		this.b = parseInt(rgbHex8.substr(5, 2), 16);
		this.a = parseInt(rgbHex8.substr(7, 2), 16) / 255;
	};
	setFromRgbHex3 = rgbHex3 => {
		this.r = 17 * parseInt(rgbHex3[1]);
		this.g = 17 * parseInt(rgbHex3[2]);
		this.b = 17 * parseInt(rgbHex3[3]);
		this.a = 1;
	};
	getRgbHex = () => {
		return "#"
			+ (this.r < 16 ? "0" : "") + this.r.toString(16)
			+ (this.g < 16 ? "0" : "") + this.g.toString(16)
			+ (this.b < 16 ? "0" : "") + this.b.toString(16)
			+ (this.a === 1 ? "" : (this.a <= 15 / 255 ? "0" : "") + (this.a * 255).toString(16));
	};
	getAlpha = () => {
		return this.a;
	};
	setFromRgb = rgbHex3 => {
		[this.r, this.g, this.b] = colorString.match(/\d+/g);
		this.a = 1;
	};
	setFromRgba = rgba => {
		let numbers = colorString.replace(/^.*\(/g, "").replace(/\).*$/g, "").replace(/\s+/g, "").split(",");
		this.r = parseInt(numbers[0]);
		this.g = parseInt(numbers[1]);
		this.b = parseInt(numbers[2]);
		this.a = parseFloat(numbers[3]);
	};
	getRgba = () => {
		return `rgba(${this.r ?? 0}, ${this.g ?? 0}, ${this.b ?? 0}, ${this.a ?? 0})`;
	};
}

export {Color, ColorCollection};
