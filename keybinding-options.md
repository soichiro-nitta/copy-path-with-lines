# キーボードショートカットの選択肢

## 推奨（バッティングしにくい）
- `cmd+shift+l` - "Line" のL（現在設定）
- `cmd+k cmd+l` - VS Codeのコード操作系（2段階）
- `ctrl+shift+c` - Controlキーベース
- `cmd+shift+y` - あまり使われていない

## パス関連で覚えやすい
- `cmd+shift+p` → 使用不可（コマンドパレット）
- `cmd+alt+p` - "Path" のP
- `ctrl+alt+c` - "Copy" のC（Controlベース）

## その他の候補
- `cmd+shift+;` - 記号系
- `cmd+shift+.` - 記号系
- `alt+shift+c` - Cmdなし版

## 設定変更方法
1. package.jsonの"key"を変更して再ビルド・再インストール
2. または、VS Codeの設定でキーボードショートカットを上書き：
   - コマンドパレット → "Preferences: Open Keyboard Shortcuts"
   - "copy-path-with-lines.copyPath" を検索
   - 新しいキーを設定