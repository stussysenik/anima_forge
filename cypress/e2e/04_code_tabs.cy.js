// ============================================================
//
//  TEST 4: THE LANGUAGE GALLERY
//
//  Below every animation is a code panel with tabs --
//  one for each programming language. It's like a museum
//  gallery where the same painting is shown in 5 different
//  art styles: JavaScript, WGSL, Zig, Lua, and Ruby.
//
//  These tests make sure you can flip between them.
//
// ============================================================

describe("The Language Gallery", () => {
  beforeEach(() => {
    cy.visit("/recipes/position-tween")
  })

  // ---------------------------------------------------------
  //  THE TAB BAR
  //  A row of language buttons should appear.
  // ---------------------------------------------------------

  it("shows a row of language tabs", () => {
    cy.get("[data-cy=language-tabs]")
      .should("be.visible")

    cy.get("[data-cy=language-tabs] button")
      .should("have.length.at.least", 2)
  })

  it("the first tab is selected by default", () => {
    cy.get("[data-cy=language-tabs] button")
      .first()
      .should("have.attr", "aria-selected", "true")
  })

  // ---------------------------------------------------------
  //  TAB SWITCHING
  //  Click a different tab -> its code panel appears,
  //  the previous one hides.
  // ---------------------------------------------------------

  it("clicking a tab shows that language's code", () => {
    // The first panel should be visible
    cy.get("[data-cy=code-panel] [data-tab-target=panel]")
      .first()
      .should("not.have.attr", "hidden")

    // Click the second tab
    cy.get("[data-cy=language-tabs] button")
      .eq(1)
      .click()

    // Now the second panel should be visible
    cy.get("[data-cy=code-panel] [data-tab-target=panel]")
      .eq(1)
      .should("not.have.attr", "hidden")

    // And the first panel should be hidden
    cy.get("[data-cy=code-panel] [data-tab-target=panel]")
      .first()
      .should("have.attr", "hidden")
  })

  it("the clicked tab gets marked as selected", () => {
    cy.get("[data-cy=language-tabs] button")
      .eq(1)
      .click()
      .should("have.attr", "aria-selected", "true")

    // The first tab should no longer be selected
    cy.get("[data-cy=language-tabs] button")
      .first()
      .should("have.attr", "aria-selected", "false")
  })

  // ---------------------------------------------------------
  //  CODE IS ACTUALLY THERE
  //  Each visible panel should have actual code inside.
  // ---------------------------------------------------------

  it("the visible code panel has code inside it", () => {
    cy.get("[data-cy=code-panel] [data-tab-target=panel]")
      .first()
      .find("code")
      .should("not.be.empty")
  })

  it("each tab has its own code (not all the same)", () => {
    // Read the first tab's code
    cy.get("[data-cy=code-panel] [data-tab-target=panel]")
      .first()
      .find("code")
      .invoke("text")
      .as("firstCode")

    // Switch to the second tab
    cy.get("[data-cy=language-tabs] button")
      .eq(1)
      .click()

    // Read the second tab's code
    cy.get("[data-cy=code-panel] [data-tab-target=panel]")
      .eq(1)
      .find("code")
      .invoke("text")
      .then(function (secondCode) {
        // They should be different
        expect(secondCode).to.not.equal(this.firstCode)
      })
  })

  // ---------------------------------------------------------
  //  CODE LABELS
  //  Each code block should have a human-readable label
  //  telling you what the code does.
  // ---------------------------------------------------------

  it("code blocks have descriptive labels", () => {
    cy.get("[data-cy=code-label]")
      .first()
      .should("be.visible")
      .and("not.be.empty")
  })

  // ---------------------------------------------------------
  //  THE LUA "RUN" BUTTON
  //  Lua code examples can be executed in the browser.
  //  There should be a "Run" button on the Lua tab.
  // ---------------------------------------------------------

  it("the Lua tab has a Run button", () => {
    cy.get("[data-cy=lang-tab-lua]").click()

    cy.get("[data-cy=lua-run-btn]")
      .should("be.visible")
      .and("contain", "Run")
  })

  // ---------------------------------------------------------
  //  FIVE LANGUAGES PER RECIPE
  //  The Position Tween recipe was seeded with all 5.
  // ---------------------------------------------------------

  it("Position Tween has tabs for all 5 languages", () => {
    const expectedLanguages = [
      "javascript",
      "wgsl",
      "zig",
      "lua",
      "ruby",
    ]

    expectedLanguages.forEach((lang) => {
      cy.get(`[data-cy=lang-tab-${lang}]`)
        .should("exist")
    })
  })

  // ---------------------------------------------------------
  //  QUICK CHECK ACROSS ALL RECIPES
  //  Every recipe should have at least a JavaScript tab.
  // ---------------------------------------------------------

  const recipes = [
    "position-tween",
    "linear-interpolation",
    "cubic-bezier-easing",
    "parallel-property-tween",
    "particle-system",
  ]

  recipes.forEach((slug) => {
    it(`"${slug}" has at least a JavaScript code tab`, () => {
      cy.visit(`/recipes/${slug}`)

      cy.get("[data-cy=lang-tab-javascript]")
        .should("exist")

      cy.get("[data-cy=code-panel-javascript]")
        .find("code")
        .should("not.be.empty")
    })
  })
})
