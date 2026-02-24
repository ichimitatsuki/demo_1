# CSS クリーンアップ報告書

## 発見された無駄な記述

### 1. 削除済みHTML要素のスタイル（削除推奨）
**場所**: 1807-1817行目
```css
/* ラベル削除（念のため無効化） */
.gallery-main__label,
.gallery-thumb__label {
    display: none !important;
}

.gallery-main::before,
.gallery-main::after,
.gallery-thumb::before,
.gallery-thumb::after {
    content: none !important;
}
```
**理由**: HTMLから既に削除済みのため不要

---

### 2. 重複したスタイル定義（統合推奨）
**場所**: 784-858行目（PCメディアクエリ内）
- `body .reasons-item h3` が3箇所で重複定義
- `body .reasons-item p` が4箇所で重複定義

**現状**:
- 784行目: グループA（18px）
- 795行目: margin-bottom
- 802行目: グループB（15px）
- 825行目: 説明文のテキスト調整
- 849行目: 見出しを左揃え
- 856行目: padding-left

**推奨**: 1つのブロックに統合

---

### 3. 使用されていないセクション全体（削除推奨）
**場所**: 5390-5463行目付近
```css
/* スタジオ紹介セクション（#studio） */
#studio { ... }
.studio-hero { ... }
.studio-gallery-item { ... }
```
**理由**: HTMLに `#studio` セクションが存在しない

---

### 4. その他の確認事項
- `!important` が1068箇所（過剰使用の可能性）
- `display: none` や `content: none` が98箇所（無効化されたスタイルの残骸の可能性）

## 削除推奨の優先順位

1. **高**: `.gallery-main__label` / `.gallery-thumb__label` のスタイル（HTML削除済み）
2. **高**: `#studio` セクション全体（HTMLに存在しない）
3. **中**: `body .reasons-item` の重複定義の統合
4. **低**: 無効化されたスタイルの残骸の確認
