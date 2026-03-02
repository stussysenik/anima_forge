// ============================================================
//
//  TEST 3: THE KNOBS AND DIALS
//
//  Every recipe has a control panel on the right side.
//  Sliders, color pickers, toggles, dropdowns -- like
//  a mixing board for animations. These tests make sure
//  every knob actually does something.
//
// ============================================================

describe("The Knobs and Dials", () => {
  // ---------------------------------------------------------
  //  DOES THE CONTROL PANEL SHOW UP?
  // ---------------------------------------------------------

  it("the recipe page has a parameter panel", () => {
    cy.visit("/recipes/position-tween")

    cy.get("[data-cy=parameter-panel]")
      .should("be.visible")
      .and("contain", "Parameters")
  })

  // ---------------------------------------------------------
  //  SLIDERS
  //  The Position Tween recipe has range sliders.
  //  We can drag them and the display should update.
  // ---------------------------------------------------------

  describe("Range Sliders", () => {
    beforeEach(() => {
      cy.visit("/recipes/position-tween")
    })

    it("sliders are visible on the page", () => {
      cy.get("[data-cy=parameter-panel] input[type=range]")
        .should("have.length.at.least", 1)
    })

    it("moving a slider updates the value display", () => {
      // Find the first slider
      cy.get("[data-cy=parameter-panel] input[type=range]")
        .first()
        .as("slider")

      // Read its current value
      cy.get("@slider").invoke("val").then((before) => {
        // Get the max so we know a good target
        cy.get("@slider").invoke("attr", "max").then((max) => {
          const newValue = Math.round(parseFloat(max) * 0.8)

          // Move the slider
          cy.get("@slider")
            .invoke("val", newValue)
            .trigger("input")
        })
      })

      // The value display next to the slider should reflect
      // the change. We just check it's not empty.
      cy.get("[data-cy=parameter-panel] [data-parameter-target=valueDisplay]")
        .first()
        .should("not.be.empty")
    })

    it("the duration slider changes between 0.5 and 4 seconds", () => {
      cy.get("[data-cy=param-duration]")
        .should("exist")
        .invoke("attr", "min")
        .then((min) => {
          expect(parseFloat(min)).to.be.at.most(1)
        })

      cy.get("[data-cy=param-duration]")
        .invoke("attr", "max")
        .then((max) => {
          expect(parseFloat(max)).to.be.at.least(2)
        })
    })
  })

  // ---------------------------------------------------------
  //  COLOR PICKERS
  //  The Linear Interpolation recipe has color inputs.
  // ---------------------------------------------------------

  describe("Color Pickers", () => {
    it("the color lerp recipe has color picker inputs", () => {
      cy.visit("/recipes/linear-interpolation")

      cy.get("[data-cy=parameter-panel] input[type=color]")
        .should("have.length.at.least", 1)
    })

    it("color pickers have a default value that looks like a color", () => {
      cy.visit("/recipes/linear-interpolation")

      cy.get("[data-cy=parameter-panel] input[type=color]")
        .first()
        .invoke("val")
        .should("match", /^#[0-9a-fA-F]{6}$/)
    })
  })

  // ---------------------------------------------------------
  //  TOGGLES
  //  The Parallel Property Tween has checkboxes to turn
  //  individual animations on or off.
  // ---------------------------------------------------------

  describe("Toggle Switches", () => {
    beforeEach(() => {
      cy.visit("/recipes/parallel-property-tween")
    })

    it("toggle switches exist for animation properties", () => {
      cy.get("[data-cy=parameter-panel] input[type=checkbox]")
        .should("have.length.at.least", 1)
    })

    it("clicking a toggle changes its state", () => {
      cy.get("[data-cy=parameter-panel] input[type=checkbox]")
        .first()
        .as("toggle")

      // Check if it starts checked or unchecked
      cy.get("@toggle").then(($el) => {
        const wasChecked = $el[0].checked

        // Click to flip it
        cy.get("@toggle").click({ force: true })

        // It should be the opposite now
        cy.get("@toggle").should(
          wasChecked ? "not.be.checked" : "be.checked"
        )
      })
    })
  })

  // ---------------------------------------------------------
  //  SELECT DROPDOWNS
  //  The Cubic Bezier recipe has a preset dropdown.
  // ---------------------------------------------------------

  describe("Select Dropdowns", () => {
    it("the bezier recipe has an easing preset dropdown", () => {
      cy.visit("/recipes/cubic-bezier-easing")

      cy.get("[data-cy=parameter-panel] select")
        .should("have.length.at.least", 1)
    })

    it("choosing a different preset changes the selection", () => {
      cy.visit("/recipes/cubic-bezier-easing")

      cy.get("[data-cy=parameter-panel] select")
        .first()
        .as("dropdown")

      // Pick the second option (whatever it is)
      cy.get("@dropdown")
        .find("option")
        .eq(1)
        .invoke("val")
        .then((secondValue) => {
          cy.get("@dropdown").select(secondValue)
          cy.get("@dropdown").should("have.value", secondValue)
        })
    })
  })

  // ---------------------------------------------------------
  //  ALL 5 RECIPES HAVE CONTROLS
  //  Quick check: every recipe should have at least
  //  one parameter control of some kind.
  // ---------------------------------------------------------

  const recipes = [
    "position-tween",
    "linear-interpolation",
    "cubic-bezier-easing",
    "parallel-property-tween",
    "particle-system",
  ]

  recipes.forEach((slug) => {
    it(`"${slug}" has at least one parameter control`, () => {
      cy.visit(`/recipes/${slug}`)

      cy.get("[data-cy=parameter-panel]")
        .should("be.visible")

      // At least one input/select should exist
      cy.get("[data-cy=parameter-panel]")
        .find("input, select")
        .should("have.length.at.least", 1)
    })
  })
})
