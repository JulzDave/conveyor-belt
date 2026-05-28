// Minimal activation implementation for the Conveyor Belt extension.
// Place your arbitrary ZIP assets under the `assets/` directory.

function activate(context) {
    console.log('Conveyor Belt extension activated');
}

function deactivate() {
    // No cleanup required for this minimal extension.
}

module.exports = {
    activate,
    deactivate
};
