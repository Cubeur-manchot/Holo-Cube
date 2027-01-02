import highlighter from "./highlighter.js";

/* form change event handlers */

const instantiateRunnerForm = document.getElementById("instantiate-runner-form");
const handleInstantiateRunnerFormChange = event => {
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

runSequencesForm.addEventListener("change", handleRunSequencesFormChange);

instantiateRunnerForm.addEventListener("beforeinput", handleFieldBeforeInput);

handleRunSequencesFormChange(); // set initial value before user updates
