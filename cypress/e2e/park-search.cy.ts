describe("Park Search", () => {
	it("can visit the park homepage", () => {
		cy.visit("http://localhost:3000");

		cy.contains("探索臺北市親子公園").should("be.visible");
	});

	it("can search for a park by name", () => {
		cy.visit("http://localhost:3000");

		// 確認搜尋前有其他公園
		cy.get('[data-cy="park-name"]').should(($names) => {
			const names = [...$names].map((el) => el.textContent);
			expect(names.some((name) => !name?.includes("松德公園"))).to.equal(true);
		});

		// 模擬使用者搜尋
		cy.get('[data-cy="park-search-input"]').type("松德公園");

		// 驗證松德公園確實出現
		cy.contains('[data-cy="park-name"]', "松德公園").should("be.visible");

		// 驗證目前顯示的每張卡片都符合搜尋條件
		cy.get('[data-cy="park-name"]').should(($names) => {
			expect($names.length).to.be.greaterThan(0);

			[...$names].forEach((name) => {
				expect(name.textContent).to.include("松德公園");
			});
		});
	});

	it("shows an empty state when no park matches", () => {
		cy.visit("http://localhost:3000");

		cy.get('[data-cy="park-search-input"]').type("不存在的測試公園123");

		cy.get('[data-cy="park-empty-state"]').should("be.visible");

		cy.get('[data-cy="park-card"]').should("not.exist");

		cy.get('[data-cy="park-count"]').should("have.text", "共找到 0 座公園");
	});

	it("restores park results after clearing search", () => {
		cy.visit("http://localhost:3000");

		cy.get('[data-cy="park-count"]')
			.invoke("text")
			.then((initialCount) => {
				cy.get('[data-cy="park-search-input"]').type("松德公園");

				cy.get('button[aria-label="清除搜尋關鍵字"]').click();

				cy.get('[data-cy="park-search-input"]').should("have.value", "");

				cy.get('[data-cy="park-count"]').should("have.text", initialCount);
			});
	});

	it("can filter parks by district", () => {
		cy.visit("http://localhost:3000");

		// Debug：先確認 React 搜尋功能可以正常互動
		cy.get('[data-cy="park-search-input"]').type("松德公園");

		cy.get('button[aria-label="清除搜尋關鍵字"]').should("be.visible").click();

		// 確認已清除搜尋條件
		cy.get('[data-cy="park-search-input"]').should("have.value", "");

		// 點擊行政區按鈕
		cy.get("#district-select").click();

		// 確認下拉選單成功展開
		cy.get("#district-select").should("have.attr", "aria-expanded", "true");

		// 選擇信義區
		cy.contains('[data-cy="district-option"]', "信義區").click();

		// 驗證行政區篩選結果
		cy.get('[data-cy="park-district"]').should(($districts) => {
			expect($districts.length).to.be.greaterThan(0);

			[...$districts].forEach((district) => {
				expect(district.textContent?.trim()).to.equal("信義區");
			});
		});
	});
});
