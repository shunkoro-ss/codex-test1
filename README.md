# React Hello World アプリ

## Plan (作業計画)
- `main/ReactAP` 直下で `npm create vite@latest` を実行し、React + Vite テンプレートを作成する。
- `index.html` にルート要素 `#root` を配置し、`src/main.jsx` をエントリースクリプトとして読み込む。
- `src/main.jsx` で `ReactDOM.createRoot` により `App` コンポーネントをマウントする。
- `src/App.jsx` で中央に「Hello World」を表示するシンプルな UI を組む。
- `src/styles.css` で背景色やカード風の余白など最小限のレイアウトを整える。
- `package.json` に `dev`/`build`/`preview` スクリプトを定義し、`vite.config.js` で React プラグインを有効化する。
- **追加改修**: 背景色を白・黒・青の3通りで切り替えるトグルボタンを `App` に実装し、各テーマごとに文字色も自動調整する。

## 使用ライブラリとバージョン
- React 18.3.1 / React DOM 18.3.1
- Vite 5.3.4
- @vitejs/plugin-react 4.3.1

## 新規追加ライブラリ
- 追加なし（既存の React + Vite の依存関係のみを利用）

## プロジェクト構成
- `index.html`: ルート要素とエントリースクリプトを読み込む HTML。
- `src/main.jsx`: React アプリのエントリーポイント。`App` コンポーネントを DOM にマウントし、初期テーマを設定。
- `src/App.jsx`: `Hello World` と背景色切り替えボタンを表示するメインコンポーネント。押下のたびに白→黒→青の順にテーマを変更。
- `src/styles.css`: テーマごとの色変数を定義し、背景・文字・ボタン色を自動で切り替えるスタイルシート。
- `vite.config.js`: Vite の設定。React プラグインと開発サーバーの基本設定を含む。
- `package.json`: 依存関係と npm スクリプトの定義。
- `.gitignore`: `node_modules`、`dist`、ログ、環境変数ファイル（`.env*`）などを Git から除外する設定。

## セットアップと実行
1. 事前準備
   - Node.js 18 以上をインストール。
   - このディレクトリ（`main/ReactAP`）に移動。
2. 依存関係のインストール
   ```bash
   npm install
   ```
3. 開発サーバーの起動
   ```bash
   npm run dev
   ```
   ブラウザで表示されるローカルホストの URL（通常は `http://localhost:5173/`）にアクセスする。
4. 本番ビルド
   ```bash
   npm run build
   ```
   成果物が `dist/` に生成されることを確認する。
5. ビルド成果物のプレビュー
   ```bash
   npm run preview
   ```
   本番ビルドをローカルでホストし、動作を再度確認する。

## 動作概要
開発サーバーを起動すると、画面中央に大きな「Hello World」と説明文が表示されます。中央のボタンを押すたびに背景色が白・黒・青で切り替わり、文字色も自動調整されて視認性を保ったまま配色を確認できます。
