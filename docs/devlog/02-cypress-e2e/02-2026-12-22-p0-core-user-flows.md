### Debugging Notes

#### Issue 1：404 Not Found

**原因：**
未設定 Cypress baseUrl，導致 cy.visit("/")
無法正確導向 Next.js 首頁。

**解決方式：**
在 cypress.config.ts 中設定 baseUrl。

![P0-04 公園詳情頁測試結果 Base URL Error](./images/2026-12-23-p0-04-base-url-error.png)

#### Issue 2：AssertionError

**原因：**
main h1 選取到兩個元素，導致文字驗證失敗。

**解決方式：**
新增 data-cy="park-detail-name"，精準定位元素。

![P0-04 公園詳情頁測試結果 Selector Error](./images/2026-12-23-p0-04-selector-error.png)

### Final Test Result

- Status: Passed
- Tests: 1 passing
- Duration: 910 ms

![P0-04 公園詳情頁測試結果 Park Detail Passed](./images/2026-12-23-p0-04-park-detail-passed.png.png)

### P0-05 地圖與列表切換

- 測試日期：2026-12-24
- 測試檔案：park-view-switching.cy.ts
- 測試案例：2
- 通過：2
- 失敗：0
- 測試結果：Passed

![P0-05 Map and list view switching test results](./images/2026-12-24-p0-05-park-view-switching-passed.png)

---

### P0-06 設施回報測試

- 測試日期：2026-12-24
- 測試案例：P0-06 設施損壞回報
- 測試檔案：`park-report.cy.ts`
- 測試結果：Passed
- Cypress UI Mode：1 passing
- Headless Mode：1 passing

#### Headless Mode

![P0-06 Headless Test Passed](./images/2026-12-24-p0-06-park-report-passed.png)

#### Cypress UI Mode

![P0-06 Cypress UI Test Passed](./images/2026-12-24-p0-06-park-report-ui-passed.png)

---

## P0 整體回歸測試（Regression Testing）

- 測試日期：2026-12-24
- 執行指令：`npx cypress run`
- 測試模式：Headless Mode
- 測試檔案：4 個
- 測試結果：9 passing、0 failing
- 執行時間：約 3 秒

### 測試結果

| 測試檔案 | Tests | Passing | Failing |
|---|---:|---:|---:|
| park-detail.cy.ts | 1 | 1 | 0 |
| park-report.cy.ts | 1 | 1 | 0 |
| park-search.cy.ts | 5 | 5 | 0 |
| park-view-switching.cy.ts | 2 | 2 | 0 |
| **Total** | **9** | **9** | **0** |

![P0 Core User Flows Regression Test Results](./images/2026-12-24-p0-core-flows-regression-passed.png)

### 階段性成果

- 完成全部 6 項 P0 核心使用流程測試。
- 完成 P1-01、P1-02 測試。
- 執行整體回歸測試，9 個 E2E 測試全部通過。
- 測試計畫完成進度：8/22（36.4%）。
- 下一階段：P1 重要功能與狀態管理測試。