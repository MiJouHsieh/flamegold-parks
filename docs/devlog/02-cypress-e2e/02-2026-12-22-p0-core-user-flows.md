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