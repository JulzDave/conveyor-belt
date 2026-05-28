# Conveyor Belt

A minimal Visual Studio Code extension that acts as a container for arbitrary ZIP assets.

## Usage

1. Place your ZIP file in the `assets/` directory.
2. Run `vsce package` to generate a `.vsix` package.
3. Rename the resulting `.vsix` file to `.zip` if needed.
4. Extract the renamed ZIP file to access the embedded assets.

## Notes

- This extension has no commands or UI contributions.
- It simply logs a message when activated.
- The `assets/` folder is included in the packaged extension.
