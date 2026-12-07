import highlighter from "./highlighter.js";

/* form change event handlers */

const handleInstantiateRunnerFormChange = event => {
};

const handleRunSequencesFormChange = event => {
	// get form values
	const moveSequences = document.getElementById("moveSequences").value.split("\n");
	// write code
	const code = event.target.closest(".form-and-code").querySelector(".output-code pre code");
	const outputCode = `const result = runner.run(${JSON.stringify(moveSequences.length === 1 ? moveSequences[0] : moveSequences)});`;
	code.textContent = outputCode;
	delete code.dataset.highlighted;
	highlighter.highlightElement(code);
};

/* event listeners */

for (const form of document.forms) {
	form.addEventListener("submit", event => event.preventDefault());
}

document.getElementById("instantiate-runner-form").addEventListener("change", handleInstantiateRunnerFormChange);
document.getElementById("run-sequences-form").addEventListener("change", handleRunSequencesFormChange);
