import * as vscode from 'vscode';

export function activate(context: vscode.ExtensionContext) {
    const disposable = vscode.commands.registerCommand('copy-path-with-lines.copyPath', () => {
        const editor = vscode.window.activeTextEditor;
        if (editor) {
            const doc = editor.document;
            const selection = editor.selection;
            const config = vscode.workspace.getConfiguration('copyPathWithLines');

            let relativePath = vscode.workspace.asRelativePath(doc.uri, false);
            const rewrites = config.get<Array<{ pattern: string; replace: string }>>('rewrite', []);
            for (const rewrite of rewrites) {
                relativePath = relativePath.replace(new RegExp(rewrite.pattern), rewrite.replace);
            }

            const startLine = selection.start.line + 1;
            const endLine = selection.end.line + 1;
            const compactRange = config.get<boolean>('compactRange', false);
            const includeSelectedText = config.get<boolean>('includeSelectedText', true);
            const textSelected = doc.getText(selection);

            let lineRef: string;
            if (startLine === endLine) {
                lineRef = `#L${startLine}`;
            } else {
                if (compactRange) {
                    lineRef = `#L${startLine}-${endLine}`;
                } else {
                    lineRef = `#L${startLine}-L${endLine}`;
                }
            }

            let result = `${relativePath}${lineRef}`;
            if (includeSelectedText && textSelected.length > 0) {
                result = `${result}\n\n${textSelected}`;
            }

            vscode.env.clipboard.writeText(result).then(() => {
                const message = includeSelectedText && textSelected.length > 0
                    ? `Copied path and selected text: ${relativePath}${lineRef}`
                    : `Copied: ${relativePath}${lineRef}`;
                vscode.window.showInformationMessage(message);
            });
        }
    });

    context.subscriptions.push(disposable);
}

export function deactivate() {}
