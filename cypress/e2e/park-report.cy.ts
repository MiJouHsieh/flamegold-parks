describe("P0-06 Facility Damage Reporting", () => {
	it("should successfully save a facility damage report", () => {
		const description = "設備受損";

    // Arrange: Visit park detail page
    const parkId = "park-22626bdb01b2";

    cy.visit(`/parks/${parkId}`);
    cy.get('[data-cy="park-detail-name"]').should("be.visible");

		// Act: Open report form
		cy.get('[data-cy="park-report-button"]').should("be.visible").click();

		cy.get('[data-cy="report-form"]').should("be.visible");

		// Act: Select equipment and enter description
		cy.get('[data-cy="report-equipment-checkbox"]')
			.first()
			.check()
			.should("be.checked");

		cy.get('[data-cy="report-description"]')
			.type(description)
			.should("have.value", description);

		// Act: Submit report
		cy.get('[data-cy="report-submit-button"]').should("be.visible").click();

		// Assert: Verify success message
		cy.get('[data-cy="report-success-title"]')
			.should("be.visible")
			.and("have.text", "已儲存設施問題紀錄");

		// Act: Close success dialog
		cy.get('[data-cy="report-success-confirm"]').should("be.visible").click();

		cy.get('[data-cy="report-success-confirm"]').should("not.exist");

		// Assert: Verify newly created report
		cy.get('[data-cy="park-report-card"]')
			.should("have.length", 1)
			.and("be.visible")
			.and("contain.text", description);
	});
});
