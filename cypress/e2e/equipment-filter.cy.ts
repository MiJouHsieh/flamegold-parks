describe("Equipment filtering", () => {
	beforeEach(() => {
		cy.visit("/");
	});

	//第一組測試 單一遊具篩選
	it("filters parks by equipment type", () => {
		// Arrange：驗證初始狀態
		cy.get('[data-cy="park-count"]').should("have.text", "共找到 416 座公園");

		// Act：點擊鞦韆篩選按鈕
		cy.get('[data-cy="equipment-filter-swing"]').click();

		// Assert：驗證按鈕 選取狀態
		cy.get('[data-cy="equipment-filter-swing"]').should(
			"have.attr",
			"aria-pressed",
			"true",
		);

		// Assert：驗證篩選結果數量
		cy.get('[data-cy="park-count"]').should("have.text", "共找到 47 座公園");

		// Assert：驗證顯示的每張卡片都有鞦韆
		cy.get('[data-cy="park-card"]').each(($card) => {
			cy.wrap($card)
				.contains('[data-cy="park-equipment-name"]', "鞦韆")
				.should("exist");
		});

		// Act：取消遊具篩選
		cy.get('[data-cy="equipment-filter-all"]').click();

		// Assert：驗證恢復初始數量
		cy.get('[data-cy="park-count"]').should("have.text", "共找到 416 座公園");
	});

	// 第二組測試 多條件交集
	it("combines keyword, district and equipment filters", () => {
		// Act：輸入搜尋關鍵字
		cy.get('[data-cy="park-search-input"]').type("中");

		// Act：選擇行政區
		cy.get("#district-select").click();
		cy.contains('[data-cy="district-option"]', "中正區").click();

		// Act：選擇鞦韆
		cy.get('[data-cy="equipment-filter-swing"]').click();

		// Assert：驗證交集結果數量
		cy.get('[data-cy="park-count"]').should("have.text", "共找到 1 座公園");

		cy.get('[data-cy="park-card"]').should("have.length", 1);

		// Assert：驗證公園名稱
		cy.get('[data-cy="park-name"]').should("have.text", "中央藝文公園");

		// Assert：驗證行政區
		cy.get('[data-cy="park-district"]').should("have.text", "中正區");

		// Assert：驗證遊具
		cy.get('[data-cy="park-card"]').each(($card) => {
			cy.wrap($card)
				.contains('[data-cy="park-equipment-name"]', "鞦韆")
				.should("exist");
		});

		// Act：取消遊具篩選
		cy.get('[data-cy="equipment-filter-all"]').click();

		// Assert：其他篩選條件仍然保留
		cy.get('[data-cy="park-search-input"]').should("have.value", "中");

		cy.get("#district-select").should("contain.text", "中正");

		cy.get('[data-cy="equipment-filter-all"]').should(
			"have.attr",
			"aria-pressed",
			"true",
		);
	});

	// 第三組測試 地圖與列表篩選同步
	it("keeps equipment filters across map and list views", () => {
		// Arrange：設定搜尋及遊具條件
		cy.get('[data-cy="park-search-input"]').type("新勝兒童遊樂場");
		cy.get('[data-cy="equipment-filter-rocking"]').click();

		// Assert：驗證列表結果
		cy.get('[data-cy="park-count"]').should("have.text", "共找到 1 座公園");

		cy.get('[data-cy="park-name"]').should("have.text", "新勝兒童遊樂場");

		// Act：切換地圖
		cy.get('[aria-label="公園顯示方式"]').contains("button", "地圖").click();

		// Assert：地圖出現，列表消失
		cy.get('[data-cy="park-map"]').should("be.visible");
		cy.get('[data-cy="park-list"]').should("not.exist");

		// Assert：篩選條件及數量仍然保留
		cy.get('[data-cy="equipment-filter-rocking"]').should(
			"have.attr",
			"aria-pressed",
			"true",
		);

		cy.get('[data-cy="park-count"]').should("have.text", "共找到 1 座公園");

		// Act：在地圖模式改選鞦韆
		cy.get('[data-cy="equipment-filter-swing"]').click();

		// Assert：因為此公園沒有鞦韆，結果應為 0
		cy.get('[data-cy="park-count"]').should("have.text", "共找到 0 座公園");

		// Act：切回列表
		cy.get('[aria-label="公園顯示方式"]').contains("button", "列表").click();

		// Assert：列表同樣顯示無結果
		cy.get('[data-cy="park-map"]').should("not.exist");
		cy.get('[data-cy="park-empty-state"]').should("be.visible");

		cy.get('[data-cy="park-count"]').should("have.text", "共找到 0 座公園");

		cy.get('[data-cy="equipment-filter-swing"]').should(
			"have.attr",
			"aria-pressed",
			"true",
		);
	});

	// 第四組測試 分頁、空狀態與重設篩選
	it("resets pagination and clears all filters", () => {
		// Act：前往第二頁
		cy.get('[data-cy="pagination-page-2"]').click();

		// Assert：確認目前位於第二頁
		cy.get('[data-cy="pagination-page-2"]').should(
			"have.attr",
			"aria-current",
			"page",
		);

		// Act：選擇鞦韆
		cy.get('[data-cy="equipment-filter-swing"]').click();

		// Assert：切換遊具後回到第一頁
		cy.get('[data-cy="pagination-page-1"]').should(
			"have.attr",
			"aria-current",
			"page",
		);

		cy.get('[data-cy="park-count"]').should("have.text", "共找到 47 座公園");

		// Act：設定沒有交集的篩選條件
		cy.get('[data-cy="park-search-input"]').type("新勝兒童遊樂場");

		cy.get("#district-select").click();
		cy.contains('[data-cy="district-option"]', "北投區").click();

		// Assert：驗證無搜尋結果
		cy.get('[data-cy="park-count"]').should("have.text", "共找到 0 座公園");

		cy.get('[data-cy="park-empty-state"]').should("be.visible");

		cy.get('[data-cy="park-card"]').should("not.exist");

		// Act：清除所有篩選
		cy.get('[data-cy="reset-filters"]').click();

		// Assert：搜尋關鍵字恢復
		cy.get('[data-cy="park-search-input"]').should("have.value", "");

		// Assert：行政區恢復
		cy.get("#district-select").should("contain.text", "全部行政區");

		// Assert：遊具恢復
		cy.get('[data-cy="equipment-filter-all"]').should(
			"have.attr",
			"aria-pressed",
			"true",
		);

		// Assert：公園數量恢復
		cy.get('[data-cy="park-count"]').should("have.text", "共找到 416 座公園");

		// Assert：分頁恢復
		cy.get('[data-cy="pagination-page-1"]').should(
			"have.attr",
			"aria-current",
			"page",
		);
	});
});
