/* form change event handlers */

const handleInstantiateRunnerFormChange = event => {
};

const handleRunSequencesFormChange = event => {
};

/* event listeners */

for (const form of document.forms) {
	form.addEventListener("submit", event => event.preventDefault());
}

document.getElementById("instantiate-runner-form").addEventListener("change", handleInstantiateRunnerFormChange);
document.getElementById("run-sequences-form").addEventListener("change", handleRunSequencesFormChange);
