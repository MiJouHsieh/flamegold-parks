# Cypress E2E 測試環境建置與初次驗證

- Date：2026-12-21
- Project：Flamegold Parks
- Testing Tool：Cypress
- Testing Type：End-to-End Testing

## 1. 開發目標

- 建立 Cypress E2E 測試環境。
- 依據功能重要性規劃 P0、P1、P2 測試案例。
- 驗證首頁載入、關鍵字搜尋及行政區篩選功能。
- 建立後續功能迭代的回歸測試基礎。

## 2. 實作內容

- 安裝並設定 Cypress。
- 建立 E2E 測試檔案。
- 使用 Cypress Test Runner 執行測試。
- 撰寫首頁核心功能測試。
- 驗證搜尋結果是否符合預期，而非僅確認畫面存在。

## 3. 測試執行與結果（Test Execution）

本次完成 P0 三項及 P1 兩項測試，五項測試皆成功通過。

完整案例與驗收條件記錄於 [Test Plan](./00-test-plan.md)。

### 3.1 執行指令

```bash
npx cypress run --browser chrome --spec cypress/e2e/park-search.cy.ts
```

### 3.2 測試環境

- Date：2026-12-21
- Cypress：16.6.0
- Browser：Chrome 159 (Headless)
- Node.js：v22.23.1
- Spec：`cypress/e2e/park-search.cy.ts`
- Duration：2 seconds

### 3.3 測試結果

| Priority | Test Case IDs       | Passed | Failed |
| -------- | ------------------- | ------ | ------ |
| P0       | P0-01, P0-02, P0-03 | 3      | 0      |
| P1       | P1-01, P1-02        | 2      | 0      |
| Total    | -                   | 5      | 0      |

Pass Rate：100%

### 3.4 測試結果截圖

![Cypress E2E 自動化測試結果](../../screenshots/cypress-e2e-test-results.png)

## 4. 遇到的問題與解決過程

### Cypress 操作與執行流程

初次使用 Cypress Test Runner 時，遇到設定視窗誤關及 Spec Loading 等操作問題，逐步熟悉測試檔案的開啟與執行流程。

### 測試元素定位

撰寫測試時發現選擇器相關的拼字錯誤，修正 `dta` 為 `data`，並重新驗證測試。

## 5. 學習心得

- E2E 測試可以從使用者操作流程驗證功能行為。
- 測試應明確定義預期結果，而非只確認元素存在。
- 測試案例應依照功能重要性與失敗風險安排優先順序。
- 建立測試有助於降低後續重構與功能迭代造成的回歸風險。

## 6. 後續規劃

- [ ] 持續完成 P0、P1 核心及重要功能測試。
- [ ] 補充 P2 邊界情境測試。
- [ ] 重新執行首頁 E2E 回歸測試。
- [ ] 持續補充測試規格與開發紀錄。
- [ ] 評估導入 CI/CD 自動化測試。

## 7. 相關連結（References）

- [Pull Request #1 — Add Cypress tests for park exploration](https://github.com/MiJouHsieh/flamegold-parks/pull/1)
- [Cypress E2E Test Spec](https://github.com/MiJouHsieh/flamegold-parks/blob/main/cypress/e2e/park-search.cy.ts)
