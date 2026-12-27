# 🌳 Flamegold Parks｜臺北市親子公園探索平台

隨四季換色的台灣欒樹，陪你找下一座想去的公園。

[Live Demo](https://flamegold-parks-mjh.vercel.app/)
[Product Demo](https://youtu.be/Mq2olSHblOQ)

## 01 專案介紹

Flamegold Parks 是一款以親子公園探索與遊戲設施安全為主題的 Web App，整合臺北市政府開放資料、Google Maps 地圖服務及個人探索紀錄，協助使用者查找公園及遊戲設施資訊，並提供設施問題紀錄與官方通報管道。

### 開發動機

開發靈感來自日常生活與社群媒體中的三個觀察：

- **公共遊戲空間的改善需求**：
  市議員收到民眾陳情，反映河濱公園的遊戲區因夏季高溫及缺乏遮陰設施，影響孩童遊玩與家長陪伴休息的體驗。後續增設遮陰設備後，也獲得民眾正向回饋，讓我注意到民眾反映問題對公共空間改善的重要性。

- **親子公園的探索需求**：
  有家長希望每週帶孩子探索不同的公園，但並非每座公園都設有兒童遊戲設施，需要事先搜尋及確認相關資訊。

- **遊戲設施的安全問題**：
  家長分享公園鞦韆的金屬環因長期使用而磨損變細的照片，擔心其他孩童使用時可能發生意外，透過社群媒體提醒其他家長注意安全。

因此，希望建立一個兼具公園資訊查詢、個人探索紀錄與設施問題紀錄的平台，降低資訊查找及問題反映的門檻。

### 設計理念

以台灣欒樹（Flamegold Tree）的四季色彩變化為品牌設計靈感，將樹木、葉片、花朵及不同成熟階段的果莢，轉化為五種公園探索狀態的分類圖示。

## 02 網站連結與預覽

![功能總覽](./docs/screenshots/parks-features-overview.png)

**Flamegold Parks Live Website**

https://flamegold-parks-mjh.vercel.app/

**Product Demo**

- [影片：主要操作流程](https://youtu.be/Mq2olSHblOQ)

[![Product Demo](./docs/screenshots/flamegold-parks-demo-video-cover.png)](https://youtu.be/Mq2olSHblOQ)

影片展示內容：

- 公園搜尋、行政區篩選及地圖與列表切換。
- 喜歡、已去過及已回報的個人探索紀錄。
- 公園詳細資訊、遊戲設施及地理位置。
- 設施問題紀錄表單與歷史紀錄。
- 瀏覽器資料持久化及響應式介面。

本專案目前不需要註冊或登入，即可使用所有核心功能。

## 03 核心功能

- **公園探索 Park Explorer** — 整合臺北市 416 筆遊戲場相關公園資料，支援公園名稱搜尋、行政區篩選及遊具篩選，並提供多條件交集搜尋與篩選重設功能。
- **地圖與列表 Map & List View** — 整合 Google Maps JavaScript API，透過地圖圖釘與公園卡片提供不同的資訊瀏覽方式，並共用搜尋及篩選條件。
- **個人探索紀錄 Personal Park Collection** — 提供全部、未去過、已去過、喜歡及已回報五種分類，並依操作即時更新分類數量。
- **公園詳細資訊 Park Details** — 呈現公園名稱、地址、遊戲設施種類與數量，以及地圖位置。
- **設施問題回報 Playground Issue Reporting** — 提供遊戲設施多選、問題描述、表單驗證及儲存結果提示。
- **設施問題紀錄 Issue History** — 呈現使用者已儲存的設施問題紀錄，支援展開與收合，並提供官方通報資訊。
- **資料持久化 Local Data Persistence** — 使用 localStorage 保存喜歡、已去過及設施問題紀錄，重新整理頁面後仍能保留資料。
- **響應式網頁設計 Responsive Web Design** — 依照桌機、平板及手機尺寸調整介面排列、背景圖片及操作元件。

## 04 使用技術

### 前端框架與開發語言

- Next.js — App Router、動態路由及靜態頁面生成
- React — 元件化開發、狀態管理及使用者互動
- TypeScript — 資料結構、元件 Props 與表單資料型別設計

### UI 與視覺設計

- Tailwind CSS — 響應式版面與樣式管理
- shadcn/ui — UI 元件及互動介面
- react-icons — 功能操作圖示
- 自訂品牌色彩系統與台灣欒樹分類圖示

### 地圖服務

- Google Maps JavaScript API — 地圖服務及公園地理位置呈現
- @vis.gl/react-google-maps — React 地圖元件整合

### 資料處理與儲存

- 臺北市政府 Open Data — 公園及遊戲設施資料來源
- TypeScript Data Processing Script — 原始資料清洗、配對與欄位轉換
- JSON — 公園資料儲存與讀取
- localStorage — 個人探索紀錄與設施問題紀錄

### 自動化測試與品質驗證

- Cypress — E2E 端對端自動化測試
- TypeScript — 測試案例撰寫
- Chai Assertions — 預期結果與功能驗證
- `data-cy` — 穩定且易於維護的測試選擇器
- Cypress Test Runner — 互動式測試與除錯
- Headless Mode — 命令列自動化測試與回歸驗證

### 版本控制與部署

- Git / GitHub — 版本控制與功能分支管理
- Vercel — 正式環境部署

## 05 技術亮點

### 1. 政府開放資料整合與型別設計

**問題：**

公園基本資訊與遊戲設施資料來自不同資料集，欄位與資料格式不一致，部分資料缺少地址或有效座標。

**解決方式：**

- 使用獨立的 TypeScript 腳本清洗原始 JSON 資料。
- 依行政區與公園名稱進行資料配對。
- 轉換遊具數量及經緯度等欄位的資料型別。
- 處理缺失與異常資料，建立統一的公園資料結構。

將原始資料處理與 UI 呈現邏輯分離，減少不同元件重複處理資料的需求。

![流程圖 01：政府開放資料清洗流程](./docs/flowchart/flowchart-01.png)

### 2. Next.js 頁面路由與元件設計

- 使用 Next.js App Router 建立首頁及公園詳細頁，並透過動態路由 `/parks/[id]` 對應不同公園。
- 使用 `generateStaticParams()` 預先產生公園詳細頁所需的路由參數，並使用 `notFound()` 處理不存在的公園 ID。
- 依照頁面資料讀取與互動需求區分 Server Components 及 Client Components，將搜尋、篩選、地圖及表單等需要使用者互動的功能交由 Client Components 處理。

### 3. 共用篩選狀態與資料流設計

**問題：**

地圖與列表具有不同的呈現方式，若各自維護搜尋及篩選狀態，可能造成兩種瀏覽模式的結果不一致。

**解決方式：**

- 將搜尋、行政區、遊具及探索分類等狀態集中於上層元件。
- 使用 TypeScript keyof 與 Union Type 限制遊具篩選條件。
- 透過 filter() 計算多條件交集及衍生資料（Derived State）。
- 透過 Props 將篩選結果傳遞至地圖與列表元件。
- 切換篩選條件時自動重設分頁，避免停留在無效頁碼。
- 分頁僅影響列表呈現範圍，地圖則呈現符合條件且具有有效座標的公園。
- 提供無搜尋結果提示及清除所有篩選功能。

切換瀏覽模式時保留搜尋與篩選條件，維持一致的操作體驗。

![流程圖 02：首頁搜尋與篩選資料流](./docs/flowchart/flowchart-02.png)

### 4. 跨頁面狀態與資料持久化

**問題：**

收藏、已去過及設施問題紀錄涉及不同頁面的操作，
若僅儲存於元件 State，重新整理後將失去資料。

**解決方式：**

- 使用 localStorage 保存個人探索及設施問題紀錄。
- 根據操作結果更新對應狀態與畫面。
- 重新讀取已保存的紀錄，維持首頁分類與詳細頁的資料一致性。

**技術取捨：**

考量 MVP 以公園探索及個人紀錄為核心，
暫不導入會員系統及遠端資料庫，降低開發成本
與使用者操作門檻。

![流程圖 03：個人探索紀錄資料流](./docs/flowchart/flowchart-03.png)

### 5. 表單驗證及例外情境處理

針對設施問題回報功能設計不同操作情境，包括：

- 遊戲設施多選。
- 僅選擇設施或僅填寫問題描述。
- 空白表單驗證。
- 儲存成功提示及表單重置。
- 處理搜尋無結果、缺少地址、無效座標及 404 頁面，提供明確的介面回饋。

### 6. E2E 自動化測試與品質驗證

**問題：**

公園搜尋、行政區篩選、地圖與列表切換、
公園詳情頁及設施問題回報等功能涉及多個元件、
路由導覽與狀態管理。當功能擴充或程式碼重構時，
可能影響既有的使用者操作流程，若僅依賴人工測試，
將增加重複驗證的成本。

**解決方式：**

- 導入 Cypress，使用 TypeScript 撰寫 E2E 自動化測試。
- 依照功能重要性及失效影響，規劃 P0、P1、P2 共 26 項測試案例。
- 依照使用者操作流程設計測試案例，涵蓋正常操作及例外情境。
- 使用 `data-cy` 建立專用測試選擇器，降低測試與 UI 樣式及介面文案的耦合。
- 透過 Assertion 驗證搜尋、篩選、路由導覽、地圖與列表切換及表單回報流程。
- 使用 Cypress UI Mode 進行測試與除錯，並透過 Headless Mode 建立可重複執行的回歸測試流程。

**目前測試範圍：**

| ID    | 測試案例               | 驗證內容                             | 結果      |
| ----- | ---------------------- | ------------------------------------ | --------- |
| P0-01 | 首頁載入               | 首頁正常顯示                         | ✅ Passed |
| P0-02 | 公園名稱搜尋           | 顯示符合關鍵字的公園卡片             | ✅ Passed |
| P0-03 | 行政區篩選             | 顯示符合指定行政區的公園             | ✅ Passed |
| P0-04 | 公園詳情頁             | 進入正確的公園詳情頁                 | ✅ Passed |
| P0-05 | 地圖與列表切換         | 驗證兩種瀏覽模式雙向切換             | ✅ Passed |
| P0-06 | 設施損壞回報           | 合法資料提交、成功提示及回報紀錄更新 | ✅ Passed |
| P1-01 | 無搜尋結果             | 正確顯示空狀態                       | ✅ Passed |
| P1-02 | 清空搜尋關鍵字         | 恢復搜尋前的結果數量                 | ✅ Passed |
| P1-10 | 單一遊具篩選           | 驗證指定遊具篩選結果                 | ✅ Passed |
| P1-11 | 多條件交集篩選         | 驗證關鍵字、行政區及遊具交集         | ✅ Passed |
| P1-12 | 地圖與列表篩選狀態同步 | 驗證篩選狀態及結果數量一致           | ✅ Passed |
| P1-13 | 遊具篩選分頁與重設     | 驗證分頁、空狀態及清除所有篩選       | ✅ Passed |

---

**最新測試結果（2026-12-27）：**

- Cypress：16.6.0
- 測試模式：Chrome Headless
- 測試檔案：5 個
- E2E 測試：13 個
- 通過：13
- 失敗：0
- 執行時間：約 8 秒

**測試計畫進度：**

| 優先級                      | 完成進度           |
| --------------------------- | ------------------ |
| P0 — 核心使用流程           | 6/6（100%）        |
| P1 — 重要功能與狀態管理     | 6/13（46.2%）      |
| P2 — 邊界情境與進階品質驗證 | 0/7（0%）          |
| **Total**                   | **12/26（46.2%）** |

目前已完成所有 P0 核心使用流程測試，以及 V2 遊具篩選功能的 4 項 E2E 測試，並透過整體回歸測試確認既有功能與新增功能皆符合目前測試範圍的預期結果。

**最新的回歸測試結果**

![Cypress E2E 自動化測試結果](./docs/devlog/02-cypress-e2e/images/2026-12-27-p1-equipment-filter-regression-passed.png)

**相關測試文件：**

- [E2E Test Plan](./docs/devlog/02-cypress-e2e/00-test-plan.md)
- [P0 核心使用流程測試紀錄](./docs/devlog/02-cypress-e2e/02-2026-12-22-p0-core-user-flows.md)
- [P1 遊具篩選功能測試紀錄](./docs/devlog/02-cypress-e2e/03-2026-12-26-p1-equipment-filtering.md)

## 06 本地安裝方式

### 環境需求

- Node.js
- npm
- Google Cloud 專案
- 已啟用 Maps JavaScript API 的 API Key

### 安裝步驟

1. 複製專案並進入資料夾。

```bash
git clone https://github.com/MiJouHsieh/flamegold-parks.git
cd flamegold-parks
```

2. 安裝相依套件。

```bash
npm install
```

3. 在專案根目錄建立 `.env.local` 檔案。

```env
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=your_google_maps_api_key
```

需自行申請 Google Maps API Key、啟用 Maps JavaScript API，並設定適當的網站來源及 API 使用限制。

4. 啟動本地開發伺服器。

```bash
npm run dev
```

5. 開啟終端機顯示的本地網址。

### Production Build

```bash
npm run build
npm run start
```

### E2E 自動化測試

本專案使用 Cypress 進行 E2E 自動化測試，測試檔案位於：

```
cypress/e2e/
├── equipment-filter.cy.ts
├── park-detail.cy.ts
├── park-report.cy.ts
├── park-search.cy.ts
└── park-view-switching.cy.ts
```

執行測試前，請先啟動本地開發伺服器：

```bash
npm run dev
```

保持開發伺服器運作，並開啟另一個終端機執行測試。

**互動式測試（Open Mode）**

```bash
npx cypress open
```

選擇 E2E Testing、Chrome 及對應測試檔案，即可透過 Cypress Test Runner 進行測試與除錯。

**命令列測試（Headless Mode）**

```bash
npx cypress run --browser chrome
```

**執行指定測試檔案**

```bash
npx cypress run --browser chrome --spec cypress/e2e/park-search.cy.ts
```

目前測試以 `http://localhost:3000` 為目標環境，執行前請確認本地開發伺服器及 Chrome 瀏覽器可正常使用。

## 07 資料來源與專案限制

### 資料來源

- [臺北市政府資料大平臺](https://data.taipei/)
- [臺北市政府工務局公園路燈工程管理處](https://pkl.gov.taipei/)
- Google Maps Platform

### 官方通報管道

- 臺北市民當家熱線 1999
- [臺北市陳情系統](https://1999.gov.taipei/Front/main)

### 專案限制

- 本專案為獨立開發的前端作品，並非政府官方服務。
- 公園資訊以取得的政府公開資料為基礎，實際設施及現場狀況仍以主管機關公告及現場資訊為準。
- 目前使用預先整理的 JSON 資料，尚未提供即時資料更新機制。
- 喜歡、已去過及設施問題紀錄儲存於目前使用的瀏覽器，尚未支援跨裝置同步。
- 設施問題回報功能提供個人紀錄及官方通報資訊，不會直接將資料送交政府機關。

## 08 未來規劃

- 深色模式
- 地圖圖釘群聚
- 更多公園搜尋及篩選條件
- 持續擴充 Cypress E2E 自動化測試
  - 其他複合篩選與分頁狀態管理情境
  - 個人探索紀錄與 localStorage 資料持久化
  - 設施問題回報表單驗證
  - 地圖 Marker 與篩選結果同步驗證
  - 邊界情境與響應式操作驗證
- 導入 GitHub Actions，建立 CI 自動化測試流程
- 評估導入單元測試與元件測試
- Supabase 資料庫與會員系統
- 跨裝置個人探索紀錄同步
- 設施問題照片上傳
- 政府開放資料更新機制

---

Designed & Developed by MiJou Hsieh
