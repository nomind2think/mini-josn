// The module 'vscode' contains the VS Code extensibility API
// Import the module and reference it with the alias vscode in your code below
import * as vscode from 'vscode';

// This method is called when your extension is activated
// Your extension is activated the very first time the command is executed
export function activate(context: vscode.ExtensionContext) {

	console.log('Congratulations, your extension "mini-json" is now active!');

	const transformJson = (mode: 'minify' | 'format') => {
		const editor = vscode.window.activeTextEditor;
		if (!editor) {
			return; // No open text editor
		}

		const document = editor.document;
		const text = document.getText();
		const fullRange = new vscode.Range(
			document.positionAt(0),
			document.positionAt(text.length)
		);

		try {
			const jsonObject = JSON.parse(text);
			const transformedJson = mode === 'minify'
				? JSON.stringify(jsonObject)
				: JSON.stringify(jsonObject, null, 4);
			
			editor.edit(editBuilder => {
				editBuilder.replace(fullRange, transformedJson);
			});
		} catch (e) {
			if (e instanceof Error) {
				vscode.window.showErrorMessage(`Invalid JSON: ${e.message}`);
			} else {
				vscode.window.showErrorMessage('The active file is not a valid JSON document.');
			}
		}
	};

	const minifyCommand = vscode.commands.registerCommand('mini-json.minify', () => {
		transformJson('minify');
	});

	const formatCommand = vscode.commands.registerCommand('mini-json.format', () => {
		transformJson('format');
	});

	context.subscriptions.push(minifyCommand, formatCommand);
}

// This method is called when your extension is deactivated
export function deactivate() {}
