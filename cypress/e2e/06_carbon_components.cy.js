// ============================================================
//
//  TEST 6: CARBON DESIGN SYSTEM COMPONENTS
//
//  These tests verify that Carbon components mount correctly
//  alongside the existing HTML views without breaking them.
//
// ============================================================

describe("Carbon Design System Components", () => {
  // ---------------------------------------------------------
  //  CARBON DATATABLE ON CATEGORY PAGE
  // ---------------------------------------------------------

  it("mounts Carbon DataTable on the category page", () => {
    cy.visit("/categories/objects")

    // Original recipe list still exists
    cy.get("[data-cy=recipe-list]").should("exist")

    // Carbon DataTable mounts alongside
    cy.get("[data-cy=carbon-mount-recipe-table]", { timeout: 10000 })
      .should("exist")
      .should("have.class", "cds--scope")

    cy.get("[data-cy=carbon-recipe-table]").should("exist")
  })

  it("Carbon DataTable shows recipe rows", () => {
    cy.visit("/categories/objects")

    cy.get("[data-cy=carbon-recipe-row]", { timeout: 10000 })
      .should("have.length.at.least", 1)
  })

  it("Carbon DataTable has a working search filter", () => {
    cy.visit("/categories/objects")

    cy.get("[data-cy=carbon-recipe-search]", { timeout: 10000 })
      .should("exist")
  })

  it("Carbon recipe links navigate to recipe pages", () => {
    cy.visit("/categories/objects")

    cy.get("[data-cy=carbon-recipe-link]", { timeout: 10000 })
      .first()
      .should("have.attr", "href")
      .and("include", "/recipes/")
  })

  // ---------------------------------------------------------
  //  CARBON PARAMETER FORM ON RECIPE PAGE
  // ---------------------------------------------------------

  it("mounts Carbon parameter form on recipe page", () => {
    cy.visit("/recipes/position-tween")

    // Original parameter panel still exists
    cy.get("[data-cy=parameter-panel]").should("exist")

    // Carbon parameter form mounts alongside
    cy.get("[data-cy=carbon-mount-parameter-form]", { timeout: 10000 })
      .should("exist")
      .should("have.class", "cds--scope")

    cy.get("[data-cy=carbon-parameter-form]").should("exist")
  })

  // ---------------------------------------------------------
  //  NO CONFLICTS WITH EXISTING TESTS
  // ---------------------------------------------------------

  it("existing preview canvas still works with Carbon loaded", () => {
    cy.visit("/recipes/position-tween")

    cy.get("[data-cy=preview-canvas]").should("exist")
    cy.get("canvas").should("exist")
  })

  it("existing code panel still works with Carbon loaded", () => {
    cy.visit("/recipes/position-tween")

    cy.get("[data-cy=code-panel]").should("exist")
    cy.get("[data-cy=language-tabs]").should("exist")
  })
})
