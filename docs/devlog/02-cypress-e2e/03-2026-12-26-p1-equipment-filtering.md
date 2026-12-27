# P1 遊具篩選功能測試（Equipment Filtering）

- 開發日期：2026-12-26 ～ 2026-12-27
- 開發分支：feature/equipment-filter
- 測試檔案：equipment-filter.cy.ts
- 測試工具：Cypress
- 測試結果：Passed

## 功能背景

V2 新增遊具篩選功能，讓使用者能依遊具需求，
搭配公園名稱及行政區搜尋，快速找到符合條件的公園。

本次開發整合既有的搜尋、行政區篩選、地圖、列表及分頁功能，
並透過 Cypress E2E 測試驗證核心操作流程。

## 測試目標

- 驗證單一遊具篩選結果。
- 驗證關鍵字、行政區及遊具的交集。
- 驗證地圖與列表切換時的篩選狀態。
- 驗證切換遊具時的分頁重設。
- 驗證無搜尋結果及清除所有篩選功能。
- 確認取消遊具篩選時，其他搜尋條件仍然保留。

---

## Test 01：單一遊具篩選

- 測試日期：2026-12-26
- 測試案例：filters parks by equipment type
- 測試結果：Passed

### 測試內容

1. 確認初始狀態顯示 416 座公園。
2. 點擊鞦韆篩選按鈕。
3. 驗證按鈕的 aria-pressed 選取狀態。
4. 確認篩選結果為 47 座公園。
5. 使用 each() 驗證目前頁面每張公園卡片皆包含鞦韆。
6. 點擊全部遊具，恢復顯示 416 座公園。

### Headless Mode

![Equipment Filter Headless Test Passed](./images/2026-12-26-p1-equipment-filter-passed.png)

### Cypress UI Mode

![Equipment Filter Cypress UI Test Passed](./images/2026-12-26-p1-equipment-filter-ui-passed.png)

---

## Test 02：多條件交集篩選

- 測試日期：2026-12-26 ～ 2026-12-27
- 測試案例：combines keyword, district and equipment filters
- 測試結果：Passed

### 測試內容

1. 輸入搜尋關鍵字「中」。
2. 選擇中正區。
3. 選擇鞦韆遊具。
4. 確認交集結果為 1 座公園。
5. 驗證公園名稱、行政區及遊具內容。
6. 取消遊具篩選，確認關鍵字及行政區仍然保留。

### 預期結果

- 公園名稱：中央藝文公園
- 行政區：中正區
- 遊具：鞦韆
- 搜尋結果：1 座公園

---

## Test 03：地圖與列表篩選狀態同步

- 測試日期：2026-12-26 ～ 2026-12-27
- 測試案例：keeps equipment filters across map and list views
- 測試結果：Passed

### 測試內容

1. 搜尋新勝兒童遊樂場。
2. 選擇搖搖樂遊具。
3. 確認列表顯示 1 座公園。
4. 切換至地圖模式。
5. 確認遊具選取狀態及搜尋結果數量保持一致。
6. 在地圖模式切換至鞦韆。
7. 確認搜尋結果為 0 座公園。
8. 切回列表模式，確認顯示無搜尋結果。

### 測試範圍

本次驗證地圖與列表共用的篩選狀態及搜尋結果數量，
尚未逐一驗證 Google Maps Marker 的顯示與移除。

---

## Test 04：分頁、無搜尋結果及重設篩選

- 測試日期：2026-12-26 ～ 2026-12-27
- 測試案例：resets pagination and clears all filters
- 測試結果：Passed

### 測試內容

1. 前往公園列表第二頁。
2. 切換鞦韆遊具篩選。
3. 驗證分頁自動回到第一頁。
4. 設定無交集的搜尋條件。
5. 確認顯示 0 座公園及無搜尋結果提示。
6. 點擊清除所有篩選。
7. 驗證搜尋關鍵字、行政區及遊具恢復初始值。
8. 確認公園數量恢復為 416 座，分頁回到第一頁。

---

## Debugging Notes

### Issue 1：AssertionError

**錯誤訊息：**

Timed out retrying after 4000ms

- Expected: 中正區
- Actual: 中正

**原因：**

測試預期的行政區文字與實際呈現的文字不一致，
導致 Cypress 使用文字驗證時發生 AssertionError。

**解決方式：**

確認實際元素內容及顯示規格後，
修正測試的預期文字，使其與實際結果一致。

**學習重點：**

測試失敗不一定代表功能本身存在 Bug，
也可能是測試預期值與實際產品規格不一致。

Debug 時應先確認 Actual 與 Expected 的差異，
再判斷需要修改功能程式碼或測試程式碼。

![Equipment Filter Assertion Error](./images/2026-12-26-p1-equipment-filter-assertion-error.png)

---

## Final Test Result

- 測試日期：2026-12-27
- 測試檔案：equipment-filter.cy.ts
- Cypress Version：16.6.0
- Browser：Chrome 159
- Node Version：v22.23.1
- Status：Passed
- Tests：4
- Passing：4
- Failing：0
- Pending：0
- Skipped：0
- Duration：約 2 秒

### 執行指令

`npx cypress run --browser chrome --spec cypress/e2e/equipment-filter.cy.ts`

### 測試結果

| Test Case              | Status         |
| ---------------------- | -------------- |
| 單一遊具篩選           | Passed         |
| 多條件交集篩選         | Passed         |
| 地圖與列表篩選狀態同步 | Passed         |
| 分頁、空狀態及重設篩選 | Passed         |
| **Total**              | **4/4 Passed** |

### Headless Mode

![P1 Equipment Filtering All Tests Passed](./images/2026-12-27-p1-equipment-filter-all-passed.png)

### Cypress UI Mode

![P1 Equipment Filtering Cypress UI All Tests Passed](./images/2026-12-27-p1-equipment-filter-ui-all-passed.png)

---

## 技術學習與心得

### 測試案例設計

- 使用 Arrange、Act、Assert（AAA）規劃測試流程。
- 使用 beforeEach() 建立獨立的測試初始環境。
- 將手動驗收流程轉換為 Cypress E2E 測試。

### 測試選擇器與驗證

- 使用 data-cy 建立穩定的測試選擇器。
- 使用 aria-pressed 驗證篩選按鈕的選取狀態。
- 使用 aria-current 驗證目前分頁。
- 使用 have.value 驗證搜尋輸入框的狀態。
- 使用 have.text 驗證畫面文字及搜尋結果數量。
- 使用 each()、wrap() 與 contains() 驗證每張公園卡片的遊具內容。

### React 狀態管理與資料流

- 透過 useState 管理遊具篩選條件。
- 使用 TypeScript keyof 與 Union Type 限制篩選值。
- 透過 filter() 整合多條件交集。
- 讓地圖與列表共用 visibleParks，維持篩選結果一致。
- 透過事件處理函式統一管理分頁與篩選重設。

---

## 階段性成果

- 完成 V2 遊具篩選核心功能。
- 完成遊具篩選功能手動驗收。
- 新增 equipment-filter.cy.ts。
- 完成 4 個遊具篩選 E2E 測試案例。
- Cypress UI Mode 與 Headless Mode 皆通過。
- 完成測試錯誤排查及修正。
- 下一階段：執行整體回歸測試、更新 README。

---

## 整體回歸測試（Regression Testing）

- 測試日期：2026-12-27
- 執行指令：`npx cypress run --browser chrome`
- 測試模式：Headless Mode
- 測試檔案：5 個
- 測試結果：12 passing、1 failing
- 執行時間：約 12 秒

### 測試結果

| 測試檔案                  |  Tests | Passing | Failing |
| ------------------------- | -----: | ------: | ------: |
| equipment-filter.cy.ts    |      4 |       4 |       0 |
| park-detail.cy.ts         |      1 |       1 |       0 |
| park-report.cy.ts         |      1 |       1 |       0 |
| park-search.cy.ts         |      5 |       4 |       1 |
| park-view-switching.cy.ts |      2 |       2 |       0 |
| **Total**                 | **13** |  **12** |   **1** |

![P1 Regression Test Failed](./images/2026-12-27-p1-regression-failed.png)

### Debugging Notes

#### Issue 1：District Selector AssertionError

**原因：**

既有行政區篩選測試使用正規表示式 /^信義區$/，
但未能找到符合該文字條件的行政區選項，
導致 Cypress 重試 4000ms 後測試失敗。

**排查方向：**

確認行政區選項的實際顯示文字、
測試選擇器及正規表示式是否一致。

![District Regression Cypress UI Error](./images/2026-12-27-p1-regression-district-ui-error.png)

![District Regression Assertion Error](./images/2026-12-27-p1-regression-district-error.png)

---

**解決方式：**

- 新增 aria-expanded 驗證，確認行政區下拉選單是否成功展開。
- 透過搜尋及清除操作，確認 React 元件已能正常互動。
- 修正行政區選項及卡片文字的驗證條件。
- 重新執行 park-search.cy.ts，確認所有測試通過。

**修正結果：**

- Tests：5
- Passing：5
- Failing：0
- Status：Passed

**後續改善：**

目前推測下拉選單未展開與元件初始化時機有關。
後續可建立明確的頁面互動就緒條件，
避免行政區測試依賴額外的搜尋操作。

![District Regression Test Passed](./images/2026-12-27-p1-regression-district-passed.png)

---

## P1 遊具篩選整體回歸測試（Regression Testing）

- 測試日期：2026-12-27
- 執行指令：`npx cypress run --browser chrome`
- 測試模式：Headless Mode
- 測試檔案：5 個
- 測試結果：13 passing、0 failing
- 執行時間：約 8 秒

### 測試結果

| 測試檔案 | Tests | Passing | Failing |
|---|---:|---:|---:|
| equipment-filter.cy.ts | 4 | 4 | 0 |
| park-detail.cy.ts | 1 | 1 | 0 |
| park-report.cy.ts | 1 | 1 | 0 |
| park-search.cy.ts | 5 | 5 | 0 |
| park-view-switching.cy.ts | 2 | 2 | 0 |
| **Total** | **13** | **13** | **0** |

![P1 Equipment Filtering Regression Test Results](./images/2026-12-27-p1-equipment-filter-regression-passed.png)

### 階段性成果

- 完成 V2 遊具篩選核心功能。
- 完成遊具篩選功能手動驗收。
- 新增 4 個遊具篩選 E2E 測試案例。
- 排查行政區下拉選單互動及文字驗證問題。
- 完成整體回歸測試，13 個 E2E 測試全部通過。
- 確認既有核心測試流程仍能正常運作。
- 下一階段：更新 README、建立 PR 及合併分支。

### 後續改善

- 建立明確的頁面互動就緒條件。
- 補充地圖 Marker 的測試覆蓋率。
- 優化遊具篩選圖示及使用者介面。