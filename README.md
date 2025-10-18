# Copy Path with Lines

VS Code / Cursor 拡張機能です。エディターで選択中のファイルパスと行番号範囲をクリップボードにコピーします。

## 主な機能
- コマンド `Copy Path with Lines`（ID: `copy-path-with-lines.copyPath`）
- デフォルトのショートカット `cmd+alt+c`
- 行範囲を `#L10-L20` またはコンパクト形式 `#L10-20` で出力
- パス書き換えルール `copyPathWithLines.rewrite` の設定に対応

## 開発
```bash
pnpm install
pnpm run compile
pnpm dlx @vscode/vsce package --out copy-path-with-lines-0.0.1.vsix
```

生成された VSIX は VS Code / Cursor から「Install from VSIX」で導入できます。
