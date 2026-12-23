### Debugging Notes

#### Issue 1：404 Not Found

**原因：**
未設定 Cypress baseUrl，導致 cy.visit("/")
無法正確導向 Next.js 首頁。

**解決方式：**
在 cypress.config.ts 中設定 baseUrl。

![Base URL Error](../../../cypress/screenshots/p0-04-base-url-error.png/)

#### Issue 2：AssertionError

**原因：**
main h1 選取到兩個元素，導致文字驗證失敗。

**解決方式：**
新增 data-cy="park-detail-name"，精準定位元素。

![Selector Error](../../../cypress/screenshots/p0-04-selector-error.png)

### Final Test Result

- Status: Passed
- Tests: 1 passing
- Duration: 910 ms

![Park Detail Passed](../../../cypress/screenshots/p0-04-park-detail-passed.png)