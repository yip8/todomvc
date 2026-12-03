# TodoMVC QA 自動化

每個以 `master` 為目標的 PR 都跑 React 的 Cypress 使用者旅程。合併後會以 `master` 的提交再跑一次。QA 覆核依據是實際受測版本、重跑結果和證據。

## 實施順序

1. 提交 QA 工作流程和兩份範本，確認 PR 出現 `qa-react`，GitHub 的 New issue 可選 Bug 範本。
2. 用測試 PR 驗證同一檢查在刻意失敗時變紅、修復後變綠，並保留兩次紀錄。
3. 基準穩定後，由維護者決定是否將 `qa-react` 設為 `master` 的必要狀態檢查。
4. 手動執行六個維護中的範例，逐一核對工作、證據和已知跳過項目。

## 怎樣重跑

工作流程位於 [qa.yml](.github/workflows/qa.yml)。合併後可從 **Actions → TodoMVC QA → Run workflow** 手動重跑。勾選 `full_suite` 可同時驗證 React、Angular、Preact、React Redux、Svelte 和 Vue。每個框架會安裝鎖定依賴並從受測版本重新建置。Lit 或舊範例可按[既有測試說明](tests/README.md)個別調查。

在儲存庫根目錄，以 Node.js 22.12 或以上的 22.x 版本執行：

```bash
npm ci
npm --prefix examples/react ci
npm --prefix examples/react run build
CYPRESS_framework=react npm test
```

PowerShell 用 `$env:CYPRESS_framework = 'react'` 設定框架後，執行 `npm.cmd test`。測試入口是[共用 Cypress 測試](cypress/e2e/spec.cy.js)，測試伺服器是 [tests/server.js](tests/server.js)。Angular 的建置入口位於 `dist/browser`，其他五個範例使用 `dist`。

## 首輪使用者旅程

依 [TodoMVC 規格](app-spec.md)，使用合成待辦，例如「買牛奶」和「交報告」。

| 情境 | 操作 | 預期 |
| --- | --- | --- |
| 新增與編輯 | 新增兩項待辦，修改一項，再以 Escape 取消另一次編輯 | 新名稱保存，取消時保留原值 |
| 完成與篩選 | 完成一項，在 All、Active、Completed 間切換 | 各篩選顯示正確項目，未完成數量正確 |
| 清除完成項目 | 按 Clear completed | 只移除已完成項目 |
| 重新整理後保留資料 | 建立並完成待辦後重新整理 | 規格要求持久化。React 等維護中範例的現有測試會跳過這項，記錄為「跳過」 |

## 留證與覆核

1. 建立或接續原 [Bug Issue](.github/ISSUE_TEMPLATE/bug範本.md)，記下框架、受測 SHA、環境、重現步驟、預期與實際結果。
2. 用[錯誤修正 PR 範本](.github/PULL_REQUEST_TEMPLATE/錯誤修正PR範本.md)連結 Issue。建立 PR 時可在網址加入 `template=錯誤修正PR範本.md` 查詢參數。
3. 在 Issue 或 PR 附修前和修後的 Actions 連結。Actions 摘要記錄受測 SHA 與執行狀態。Artifacts 保存 JUnit、Cypress 日誌和已產生的失敗截圖，保留 14 天。
4. 由測試執行人核對原失敗路徑、相關回歸、已知跳過和下一步。既有例外可查 [tests/knownIssues.js](tests/knownIssues.js) 和共用測試。

| 情境／框架 | 受測 SHA／環境 | 預期與實際 | 判定 | 證據／下一步 |
| --- | --- | --- | --- | --- |
| 例：React 清除完成項目 | 填寫受測提交 | 預期只移除已完成項目，填寫實際結果 | 通過／失敗／跳過／受阻／未執行 | 填寫修前、修後 run 與跟進事項 |
