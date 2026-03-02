// ============================================================
//
//  TEST 1: WALKING AROUND ANIMAFORGE
//
//  Think of AnimaForge like a museum with rooms (categories)
//  and exhibits (recipes). These tests check that we can
//  walk from room to room without getting lost.
//
// ============================================================

describe("Walking Around AnimaForge", () => {
  // ---------------------------------------------------------
  //  THE FRONT DOOR
  //  When we first arrive, do we see a welcome sign?
  // ---------------------------------------------------------

  it("shows a welcome message on the home page", () => {
    cy.visit("/")

    cy.get("[data-cy=hero-title]")
      .should("contain", "The Algebra of Animation")

    cy.get("[data-cy=hero-subtitle]")
      .should("contain", "category theory")
  })

  it("has a button to browse categories", () => {
    cy.visit("/")

    cy.get("[data-cy=browse-categories-btn]")
      .should("be.visible")
      .and("contain", "Browse Categories")
  })

  it("has a shortcut to jump straight to Recipe 1", () => {
    cy.visit("/")

    cy.get("[data-cy=start-recipe-btn]")
      .should("be.visible")
      .and("contain", "Start with Recipe 1")
  })

  // ---------------------------------------------------------
  //  THE MAP ROOM
  //  All 14 categories should appear as clickable cards.
  // ---------------------------------------------------------

  it("shows all 14 category cards on the home page", () => {
    cy.visit("/")

    cy.get("[data-cy=category-card]")
      .should("have.length", 14)
  })

  it("each card shows a category name", () => {
    cy.visit("/")

    cy.get("[data-cy=category-name]").first()
      .should("not.be.empty")
  })

  // ---------------------------------------------------------
  //  WALKING INTO A ROOM
  //  Click a category card -> land on that category's page.
  // ---------------------------------------------------------

  it("clicking a category card opens that category", () => {
    cy.visit("/")

    cy.get("[data-cy=category-card]").first().click()

    cy.get("[data-cy=category-page]")
      .should("exist")

    cy.get("[data-cy=category-title]")
      .should("be.visible")
  })

  it("the category page shows a breadcrumb trail", () => {
    cy.visit("/")
    cy.get("[data-cy=category-card]").first().click()

    cy.get("[data-cy=breadcrumb]")
      .should("contain", "Categories")
  })

  it("the category page shows a math concept", () => {
    cy.visit("/")
    cy.get("[data-cy=category-card]").first().click()

    cy.get("[data-cy=math-concept]")
      .should("be.visible")
      .and("not.be.empty")
  })

  // ---------------------------------------------------------
  //  FINDING AN EXHIBIT
  //  Categories with recipes should list them.
  //  Click a recipe -> land on the recipe page.
  // ---------------------------------------------------------

  it("a category with recipes shows a recipe list", () => {
    cy.visit("/categories/objects")

    cy.get("[data-cy=recipe-list]")
      .should("exist")

    cy.get("[data-cy=recipe-card]")
      .should("have.length.at.least", 1)
  })

  it("clicking a recipe card opens the recipe page", () => {
    cy.visit("/categories/objects")

    cy.get("[data-cy=recipe-card]").first().click()

    cy.get("[data-cy=recipe-title]")
      .should("be.visible")
  })

  // ---------------------------------------------------------
  //  THE CATEGORIES INDEX
  //  There's a dedicated page that lists every category.
  // ---------------------------------------------------------

  it("the Browse Categories button goes to the categories index", () => {
    cy.visit("/")

    cy.get("[data-cy=browse-categories-btn]").click()

    cy.get("[data-cy=categories-page]")
      .should("exist")

    cy.get("[data-cy=page-title]")
      .should("contain", "Categories")
  })

  it("the categories index also shows 14 cards", () => {
    cy.visit("/categories")

    cy.get("[data-cy=category-card]")
      .should("have.length", 14)
  })

  // ---------------------------------------------------------
  //  BREADCRUMB NAVIGATION
  //  On a recipe page, the breadcrumb lets us go back up.
  // ---------------------------------------------------------

  it("recipe breadcrumb links back to the parent category", () => {
    cy.visit("/recipes/position-tween")

    cy.get("[data-cy=breadcrumb-category]")
      .should("be.visible")
      .click()

    cy.get("[data-cy=category-page]")
      .should("exist")
  })

  // ---------------------------------------------------------
  //  QUICK ROUND-TRIP
  //  Home -> Category -> Recipe -> back to Category -> Home
  // ---------------------------------------------------------

  it("completes a full round-trip through the site", () => {
    // Start at home
    cy.visit("/")
    cy.get("[data-cy=hero-title]").should("be.visible")

    // Go to a category
    cy.get("[data-cy=category-card]").first().click()
    cy.get("[data-cy=category-title]").should("be.visible")

    // If this category has recipes, go to one
    cy.get("body").then(($body) => {
      if ($body.find("[data-cy=recipe-card]").length > 0) {
        cy.get("[data-cy=recipe-card]").first().click()
        cy.get("[data-cy=recipe-title]").should("be.visible")

        // Go back via breadcrumb
        cy.get("[data-cy=breadcrumb-category]").click()
        cy.get("[data-cy=category-title]").should("be.visible")
      }
    })

    // Go back to categories
    cy.get("[data-cy=breadcrumb]").contains("Categories").click()
    cy.get("[data-cy=categories-page]").should("exist")
  })
})
