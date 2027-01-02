import highlighter from "./highlighter.js";

import {Color, ColorCollection} from "./holoCubeLoader.js";

/* form change event handlers */

const instantiateRunnerForm = document.getElementById("instantiate-runner-form");
const numberFields = instantiateRunnerForm.querySelectorAll("input[type=number][name]");
const inOutputField = document.getElementById("in-output");
const colorSchemeFields = [...instantiateRunnerForm.querySelectorAll("#color-scheme input.color-picker")];

const instantiateRunnerOutputCode = instantiateRunnerForm.closest(".form-and-code").querySelector(".output-code code");

const handleInstantiateRunnerFormChange = event => {
	const formValues = Object.fromEntries(new FormData(instantiateRunnerForm));
	// clean types
	numberFields.forEach(field => formValues[field.name] = field.valueAsNumber);
	formValues.verbosity = +formValues.verbosity;
	formValues["in-output"] = inOutputField.checked;
	// build runner input object
	const includeColorScheme = !colorSchemeFields.every(field => Color.equals(field.value, field.defaultValue));
	const includeDrawingOptions =
		formValues["image-height"] !== 100 || formValues["image-width"] !== 100 || formValues["image-scale"] !== 1
		|| formValues["puzzle-height"] !== 100 || formValues["puzzle-width"] !== 100 || formValues["puzzle-scale"] !== 1
		|| formValues.view !== "plan";
	const includeLogger = formValues.verbosity !== 2 || formValues["in-output"];
	const runnerInput = {
		puzzle: {
			fullName: `cube${Array(3).fill(formValues["puzzle-size"]).join("x")}`,
			...(formValues.stage && { mask: formValues.stage }),
			...(includeColorScheme && {
				colorScheme: colorSchemeFields
					.sort((field1, field2) => +field1.dataset.order - +field2.dataset.order)
					.map(field => [...ColorCollection.aliases].find(([_, colorCode]) => Color.equals(field.value, colorCode))?.[0] ?? field.value)
			})
		},
		...(includeDrawingOptions && {
			drawingOptions: {
				...(formValues.view !== "plan" && { view: formValues.view }),
				...(formValues["image-height"] !== 100 && { imageHeight: formValues["image-height"] }),
				...(formValues["image-width"] !== 100 && { imageWidth: formValues["image-width"] }),
				...(formValues["image-scale"] !== 1 && { imageScale: formValues["image-scale"] }),
				...(formValues["puzzle-height"] !== 100 && { puzzleHeight: formValues["puzzle-height"] }),
				...(formValues["puzzle-width"] !== 100 && { puzzleWidth: formValues["puzzle-width"] }),
				...(formValues["puzzle-scale"] !== 1 && { puzzleScale: formValues["puzzle-scale"] })
			}
		}),
		...(includeLogger && {
			logger: {
			...(formValues.verbosity !== 2 && { verbosity: formValues.verbosity }),
			...(formValues["in-output"] && { inOutput: formValues["in-output"] })
			}
		})
	};
	const outputCode = `const runner = new Runner(${JSON.stringify(runnerInput, null, 4).replace(/"(?=.*:)/g, "")});`;
	instantiateRunnerOutputCode.textContent = outputCode;
	delete instantiateRunnerOutputCode.dataset.highlighted;
	highlighter.highlightElement(instantiateRunnerOutputCode);
};

const runSequencesForm = document.getElementById("run-sequences-form");

const moveSequencesField = document.getElementById("move-sequences");
const runSequencesOutputCode = runSequencesForm.closest(".form-and-code").querySelector(".output-code code");

const handleRunSequencesFormChange = event => {
	// get form values
	const moveSequencesValue = moveSequencesField.value.split("\n");
	// write code
	const outputCode = `const result = runner.run(${JSON.stringify(moveSequencesValue.length === 1 ? moveSequencesValue[0] : moveSequencesValue, null, 4)});`;
	runSequencesOutputCode.textContent = outputCode;
	delete runSequencesOutputCode.dataset.highlighted;
	highlighter.highlightElement(runSequencesOutputCode);
};

/* form field cleaners */

const forbiddenCharacters = /[^\d.,]/;
const handleFieldBeforeInput = event => {
	const field = event.target;
	if (field.type === "number" && forbiddenCharacters.test(event.data ?? "")) {
        event.preventDefault();
    }
};

/* event listeners */

document.addEventListener("submit", event => event.preventDefault());

instantiateRunnerForm.addEventListener("change", handleInstantiateRunnerFormChange);
runSequencesForm.addEventListener("change", handleRunSequencesFormChange);

instantiateRunnerForm.addEventListener("beforeinput", handleFieldBeforeInput);

/* initial runs before user updates */

handleInstantiateRunnerFormChange();
handleRunSequencesFormChange();
