describe("Park Detail", () => {
	beforeEach(() => {
		cy.visit("/");
	});

	it("can navigate to the correct park detail page", () => {
		// Arrange：搜尋指定公園
		cy.get('[data-cy="park-search-input"]').type("松德公園");

		// Act：取得目標公園與詳情頁連結
		cy.contains('[data-cy="park-name"]', /^松德公園$/)
			.closest("a")
			.then(($link) => {
				const expectedPath = $link.attr("href");

				expect(expectedPath).to.match(/^\/parks\/[^/]+$/);

				cy.wrap($link).find('[data-cy="park-name"]').click();

				// Assert：驗證導向正確的路由
				cy.location("pathname").should("eq", expectedPath);

				// Assert：驗證詳情頁公園名稱
				cy.get('[data-cy="park-detail-name"]')
					.should("be.visible")
					.and("have.text", "松德公園");
			});
	});
});
