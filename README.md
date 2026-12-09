# @dandy1103/ui

Noah 相關專案共用的 Angular 元件。套件在 GitHub Packages，Storybook 在 https://dandy1103.github.io/noah-ui/ 。

## 開發

在這個專案根目錄開元件。`header` 可換成 `navbar` 或其他名字。

```
npm run component header
```

會建立 `projects/ui/src/lib/header/`，選擇器是 `noah-header`，不會產生 spec。同一個指令會把元件寫進 `projects/ui/src/public-api.ts`，並在同一層放 `header.stories.ts`。一個元件一個資料夾，跟 button、field 一樣，不要再包 form、layout 這層。

```
npm run storybook
```

開 http://localhost:6006/ 。

## 元件介面

- `noah-page-heading` 接收 `title` 與 `breadcrumbs`。每個麵包屑有 `label`，需要連結時再提供 `href` 或 `route`。
- `noah-table variant="list"` 提供清單列高、交錯底色、鍵盤焦點和展開樣式。用 `is-link` 標示可操作的列、`is-expanded` 和 `inline-detail` 標示展開列及其內容，`is-blank` 和 `is-empty` 分別標示補空列和空資料。預設列高為 48px，空資料區保留 10 列高度，可用 `--noah-table-row-height` 和 `--noah-table-page-size` 調整。
- `noah-sidebar` 接收 `sections`，每個分組有 `title` 和 `links`。連結有 `label` 和 `path`。
- `noah-navbar` 接收 `groups` 和 `currentLabel`。目錄來源、網址和預覽狀態由各 App 處理。
- `noah-header` 接收 `homeHref`、`userName` 和 `actions`。表單送出可以用 `(submitted)` 接管。
- `noah-button` 接收 `message`、`variant`、`size`、`type` 和 `disabled`，沿用原生點擊和表單送出。`size` 可使用 `large`（桌機 160×40、手機 100×40）或 `small`（桌機 120×40、手機 80×40）。
  - 主要按鈕 `variant="primary"` 是預設樣式，用於搜尋、提交、確認等主要操作。
  - 次要按鈕 `variant="secondary"` 使用白底、淺灰框線和藍字，用於取消、返回、清除等輔助操作。
- `noah-icon-button` 固定 40×40，接收 `icon`、`label`、`variant`、`type` 和 `disabled`。`label` 會寫進 `aria-label`。目前 `icon` 支援 `edit`、`delete`。
- `noah-input` 接收 `label`、`errorMessage`、`placeholder`、`value`、`type`、`disabled` 和 `invalid`。有 `errorMessage` 時，紅字顯示在輸入框底下。
- `noah-select` 接收 `label`、`errorMessage`、`placeholder`、`value` 和 `options`。未選取時預設顯示「請選擇」，可用 `placeholder` 自訂。有 `errorMessage` 時，下拉框會顯示紅框，錯誤訊息顯示在下方。每個選項有 `value` 與 `label`，選到之後用 `(valueChange)` 回傳。

## 共用佈景

`projects/ui/styles/theme.scss` 定義 Noah 的顏色、字體、間距和圓角。`styles/reset`、`styles/controls` 和 `styles/utilities` 都會載入同一份佈景。只需要主題變數時，可以匯入 `@dandy1103/ui/styles/theme`。

## 內容排版

在應用程式的樣式入口加入 `@use '@dandy1103/ui/styles/type';`，即可共用 `h1`–`h6` 和 `p` 的排版。在文章、說明或附件區的外層加上 `noah-prose`，裡面的原生 `ul`、`ol`、`li` 和 `a` 會套用清單標記、間距和連結樣式。頁面標題與麵包屑使用 `noah-page-heading`。

資料詳情可在樣式入口用 `@use '@dandy1103/ui/styles/controls' as ui;` 和 `@include ui.description-list;`。在原生 `dl` 加上 `noah-description-list`，每組 `dt`、`dd` 放在同一個 `div`。可加上 `noah-description-list--striped` 或 `noah-description-list--divided`，並用 `--noah-description-label-width` 和 `--noah-description-row-padding` 調整欄寬與留白。

## 文件預覽

從 `@dandy1103/ui/document-preview` 匯入 `NoahWordPreviewComponent`、`NoahPdfPreviewComponent` 或 `NoahOfficePreviewComponent`。使用這個入口的應用程式需安裝套件宣告的文件解析 peer dependencies。Word 使用 `mammoth` 或 `@file-viewer/doc`，PDF 使用 `pdfjs-dist`，Excel 和 PowerPoint 使用 `@file-viewer/core` 與各自的 renderer。

使用 PDF 或 PowerPoint 時，在 Angular 的 `assets` 將 `node_modules/@dandy1103/ui/document-preview-assets` 複製到輸出目錄的 `document-preview-assets`。Native Federation 應用程式可將解析套件加入 `skip`，並讓獨立入口參與套件共享。worker 路徑以載入預覽元件的模組位置為準。

## 發布

```
npm run publish patch
```

`patch` 可換成 `minor` 或 `major`。會改 `projects/ui/package.json` 的版本，再打包發到 GitHub Packages。失敗會把版本改回去。若原始碼版本落後於已發布套件，請先同步對應的原始碼與版本。

用 `npm run publish -- patch --dry-run` 可以先建置並預演發佈，原始碼版本會復原。

本機要有 `.npmrc`，這份檔案不進 git。金鑰永久放在 Windows 使用者環境變數，做法看 [GitHub Packages 金鑰](docs/github-packages.md)。

Storybook 網站推上 `master` 就會部署。

## 更新

在要用這個套件的專案目錄執行。套件名稱是 `@dandy1103/ui`。

```
npm install
npm install @dandy1103/ui@latest
```

`npm install` 照 `package.json` 裡的版本裝。`@latest` 裝目前最新版，並把版本寫回 `package.json`。之後再發新版不會自動跟著升，要再執行一次。

裝完重開 dev server。

## 本機即時開發

HRM 和 Shell 可直接編譯相鄰的 `noah-ui` 原始碼，不需要發版或重新安裝套件：

- HRM（會一併啟動 Shell）：在 `noah-hrm` 執行 `npm start`。若要測試已發布套件，執行 `npm run start:package`。
- 單獨啟動 Shell：在 `noah-shell` 執行 `npm run start:ui-local`。

此模式直接編譯 `../noah-ui/projects/ui/src`；修改 library 後 Angular 會自動重建並刷新，不用另外開 library watch。一般 `npm start` 和正式 build 仍使用已安裝的 npm 套件。HRM 啟動時若 Shell 已在 4200 執行，會沿用現有 Shell；要讓 Shell 也使用本機 library，先停止一般模式的 Shell，或先用 `npm run start:ui-local` 啟動 Shell。

## API 與資料庫環境

本專案本機只啟動前端 remote 或 Shell，不啟動 `noah-core`，也不使用本機 PostgreSQL。`/api`、登入與資料透過 dev proxy 連到 `noah-core` develop 與 dev DB。本專案不需要 `.env.local`。
