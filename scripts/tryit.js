import highlighter from "./highlighter.js";

/* form change event handlers */

const handleInstantiateRunnerFormChange = event => {
};

const moveSequences = document.getElementById("moveSequences");

const handleRunSequencesFormChange = event => {
	// get form values
	const moveSequencesValue = moveSequences.value.split("\n");
	// write code
	const code = event.target.closest(".form-and-code").querySelector(".output-code pre code");
	code.textContent = outputCode;
	delete code.dataset.highlighted;
	highlighter.highlightElement(code);
	const outputCode = `const result = runner.run(${JSON.stringify(moveSequencesValue.length === 1 ? moveSequencesValue[0] : moveSequencesValue)});`;
};

/* event listeners */

document.addEventListener("submit", event => event.preventDefault());
document.getElementById("instantiate-runner-form").addEventListener("change", handleInstantiateRunnerFormChange);
document.getElementById("run-sequences-form").addEventListener("change", handleRunSequencesFormChange);
