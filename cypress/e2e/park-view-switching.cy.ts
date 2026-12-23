describe("P0-05: Map and list view switching", () => {
	beforeEach(() => {
		cy.visit("/");
	});

	it("should switch from list view to map view", () => {
		// Arrange
		cy.get('[data-cy="park-list"]').should("be.visible");
		cy.get('[data-cy="park-card"]').should("exist");
		cy.get('[data-cy="park-map"]').should("not.exist");

		cy.contains("button", "列表").should("have.attr", "aria-pressed", "true");

		cy.contains("button", "地圖").should("have.attr", "aria-pressed", "false");

		// Act
		cy.contains("button", "地圖").click();

		// Assert
		cy.get('[data-cy="park-map"]').should("be.visible");
		cy.get('[data-cy="park-list"]').should("not.exist");

		cy.contains("button", "地圖").should("have.attr", "aria-pressed", "true");

		cy.contains("button", "列表").should("have.attr", "aria-pressed", "false");
	});

	it("should switch from map view to list view", () => {
		// Arrange
		cy.contains("button", "地圖").click();

		cy.get('[data-cy="park-map"]').should("be.visible");
		cy.get('[data-cy="park-list"]').should("not.exist");

		cy.contains("button", "地圖").should("have.attr", "aria-pressed", "true");

		// Act
		cy.contains("button", "列表").click();

		// Assert
		cy.get('[data-cy="park-list"]').should("be.visible");
		cy.get('[data-cy="park-card"]').should("exist");
		cy.get('[data-cy="park-map"]').should("not.exist");

		cy.contains("button", "列表").should("have.attr", "aria-pressed", "true");

		cy.contains("button", "地圖").should("have.attr", "aria-pressed", "false");
	});
});
