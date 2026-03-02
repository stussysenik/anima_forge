// ============================================================
//  ANIMAFORGE TEST HELPERS
//  These are shortcuts so our tests stay short and sweet.
// ============================================================

// --- Wait for the animation canvas to be ready ---
Cypress.Commands.add("waitForCanvas", () => {
  cy.get("[data-cy=preview-canvas]", { timeout: 8000 })
    .should("be.visible")
    .find("canvas")
    .should("exist")
})

// --- Visit a recipe by its URL slug ---
Cypress.Commands.add("visitRecipe", (slug) => {
  cy.visit(`/recipes/${slug}`)
  cy.get("[data-cy=recipe-title]").should("be.visible")
})

// --- Move a slider to a new value ---
Cypress.Commands.add("setSlider", (paramName, value) => {
  cy.get(`[data-cy=param-${paramName}]`)
    .invoke("val", value)
    .trigger("input", { force: true })
})

// --- Click a language tab ---
Cypress.Commands.add("selectLanguageTab", (language) => {
  cy.get(`[data-cy=lang-tab-${language}]`).click()
})

// Suppress Three.js WebGL warnings in test console
Cypress.on("uncaught:exception", (err) => {
  if (err.message.includes("WebGL") || err.message.includes("THREE")) {
    return false
  }
})
