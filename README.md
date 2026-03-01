# Copy Path with Lines

VS Code / Cursor 拡張機能です。エディターで選択中のファイルパスと行番号範囲、必要に応じて選択テキストをクリップボードにコピーします。

## 主な機能
- コマンド `Copy Path with Lines`（ID: `copy-path-with-lines.copyPath`）
- デフォルトのショートカット `cmd+alt+c`
- 行範囲を `#L10-L20` またはコンパクト形式 `#L10-20` で出力
- パス書き換えルール `copyPathWithLines.rewrite` の設定に対応
- `copyPathWithLines.includeSelectedText` により、選択テキストをパスの下へ続けてコピー可能（デフォルト有効）

## 出力例

```text
src/extension.ts#L10-L14

const selection = editor.selection;
const config = vscode.workspace.getConfiguration('copyPathWithLines');
```

## 開発
```bash
pnpm install
pnpm run compile
pnpm dlx @vscode/vsce package --out copy-path-with-lines-0.0.1.vsix
```

生成された VSIX は VS Code / Cursor から「Install from VSIX」で導入できます。
