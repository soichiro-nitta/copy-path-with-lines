import * as vscode from 'vscode';

export function activate(context: vscode.ExtensionContext) {
    const disposable = vscode.commands.registerCommand('copy-path-with-lines.copyPath', () => {
        const editor = vscode.window.activeTextEditor;
        if (!editor) {
            return;
        }

        const doc = editor.document;
        const selection = editor.selection;
        const config = vscode.workspace.getConfiguration('copyPathWithLines');
        
        // ワークスペースルートからの相対パスを取得
        let relativePath = vscode.workspace.asRelativePath(doc.uri, false);
        
        // rewrite設定を適用
        const rewrites = config.get<Array<{pattern: string, replace: string}>>('rewrite', []);
        for (const rewrite of rewrites) {
            const regex = new RegExp(rewrite.pattern);
            relativePath = relativePath.replace(regex, rewrite.replace);
        }
        
        // 行番号部分の生成
        const startLine = selection.start.line + 1;
        const endLine = selection.end.line + 1;
        const compactRange = config.get<boolean>('compactRange', false);
        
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
        
        const result = `${relativePath}${lineRef}`;
        
        vscode.env.clipboard.writeText(result).then(() => {
            vscode.window.showInformationMessage(`Copied: ${result}`);
        });
    });

    context.subscriptions.push(disposable);
}

export function deactivate() {}