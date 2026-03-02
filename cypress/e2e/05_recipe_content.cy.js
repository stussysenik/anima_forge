// ============================================================
//
//  TEST 5: THE LEARNING EXPERIENCE
//
//  AnimaForge isn't just pretty animations -- it teaches.
//  Each recipe has a difficulty badge, math notation,
//  a concept explanation, and structured content.
//
//  These tests make sure the learning pieces are in place.
//
// ============================================================

describe("The Learning Experience", () => {
  // ---------------------------------------------------------
  //  RECIPE 1: POSITION TWEEN
  //  The simplest recipe. A ball moves from A to B.
  // ---------------------------------------------------------

  describe("Recipe 1 -- Position Tween", () => {
    beforeEach(() => {
      cy.visit("/recipes/position-tween")
    })

    it("shows the recipe title", () => {
      cy.get("[data-cy=recipe-title]")
        .should("contain", "Position Tween")
    })

    it("shows a Beginner difficulty badge", () => {
      cy.get("[data-cy=difficulty-badge]")
        .should("contain", "Beginner")
    })

    it("shows which category this belongs to", () => {
      cy.get("[data-cy=recipe-category]")
        .should("be.visible")
        .and("not.be.empty")
    })

    it("shows math notation", () => {
      cy.get("[data-cy=math-notation]")
        .should("be.visible")
    })

    it("has a concept explanation section", () => {
      cy.get("[data-cy=concept-explanation]")
        .should("exist")
        .and("not.be.empty")
    })

    it("has all the main sections: canvas, params, code, explanation", () => {
      cy.get("[data-cy=preview-canvas]").should("exist")
      cy.get("[data-cy=parameter-panel]").should("exist")
      cy.get("[data-cy=code-panel]").should("exist")
      cy.get("[data-cy=concept-explanation]").should("exist")
    })
  })

  // ---------------------------------------------------------
  //  RECIPE 2: LINEAR INTERPOLATION
  //  Blending between two colors / positions.
  // ---------------------------------------------------------

  describe("Recipe 2 -- Linear Interpolation", () => {
    beforeEach(() => {
      cy.visit("/recipes/linear-interpolation")
    })

    it("shows the recipe title", () => {
      cy.get("[data-cy=recipe-title]")
        .should("contain", "Linear Interpolation")
    })

    it("shows a Beginner difficulty badge", () => {
      cy.get("[data-cy=difficulty-badge]")
        .should("contain", "Beginner")
    })

    it("has color picker parameters", () => {
      cy.get("[data-cy=parameter-panel] input[type=color]")
        .should("have.length.at.least", 1)
    })
  })

  // ---------------------------------------------------------
  //  RECIPE 3: CUBIC BEZIER EASING
  //  Interactive bezier curve with presets.
  // ---------------------------------------------------------

  describe("Recipe 3 -- Cubic Bezier Easing", () => {
    beforeEach(() => {
      cy.visit("/recipes/cubic-bezier-easing")
    })

    it("shows the recipe title", () => {
      cy.get("[data-cy=recipe-title]")
        .should("contain", "Cubic Bezier")
    })

    it("shows an Intermediate difficulty badge", () => {
      cy.get("[data-cy=difficulty-badge]")
        .should("contain", "Intermediate")
    })

    it("has a preset dropdown for easing curves", () => {
      cy.get("[data-cy=parameter-panel] select")
        .should("have.length.at.least", 1)
    })
  })

  // ---------------------------------------------------------
  //  RECIPE 4: PARALLEL PROPERTY TWEEN
  //  Animating position + rotation + scale + opacity together.
  // ---------------------------------------------------------

  describe("Recipe 4 -- Parallel Property Tween", () => {
    beforeEach(() => {
      cy.visit("/recipes/parallel-property-tween")
    })

    it("shows the recipe title", () => {
      cy.get("[data-cy=recipe-title]")
        .should("contain", "Parallel Property Tween")
    })

    it("shows an Intermediate difficulty badge", () => {
      cy.get("[data-cy=difficulty-badge]")
        .should("contain", "Intermediate")
    })

    it("has toggle switches for animation properties", () => {
      cy.get("[data-cy=parameter-panel] input[type=checkbox]")
        .should("have.length.at.least", 2)
    })
  })

  // ---------------------------------------------------------
  //  RECIPE 5: PARTICLE SYSTEM
  //  10,000 particles with physics. The big one.
  // ---------------------------------------------------------

  describe("Recipe 5 -- Particle System", () => {
    beforeEach(() => {
      cy.visit("/recipes/particle-system")
    })

    it("shows the recipe title", () => {
      cy.get("[data-cy=recipe-title]")
        .should("contain", "Particle System")
    })

    it("shows an Advanced difficulty badge", () => {
      cy.get("[data-cy=difficulty-badge]")
        .should("contain", "Advanced")
    })

    it("has physics parameters like gravity and wind", () => {
      cy.get("[data-cy=param-gravity]").should("exist")
      cy.get("[data-cy=param-wind]").should("exist")
    })

    it("has a particle count control", () => {
      cy.get("[data-cy=param-particle_count]").should("exist")
    })
  })

  // ---------------------------------------------------------
  //  DIFFICULTY BADGES ACROSS ALL RECIPES
  //  Every recipe should show a difficulty level.
  // ---------------------------------------------------------

  const recipes = [
    { slug: "position-tween",          level: "Beginner" },
    { slug: "linear-interpolation",    level: "Beginner" },
    { slug: "cubic-bezier-easing",     level: "Intermediate" },
    { slug: "parallel-property-tween", level: "Intermediate" },
    { slug: "particle-system",         level: "Advanced" },
  ]

  recipes.forEach((recipe) => {
    it(`"${recipe.slug}" shows ${recipe.level} difficulty`, () => {
      cy.visit(`/recipes/${recipe.slug}`)

      cy.get("[data-cy=difficulty-badge]")
        .should("contain", recipe.level)
    })
  })
})
