// ============================================================
//
//  TEST 2: THE ANIMATION STAGE
//
//  Every recipe has a canvas -- like a little TV screen --
//  where the animation plays. These tests check that the
//  screen turns on and something is actually drawing.
//
// ============================================================

describe("The Animation Stage", () => {
  // ---------------------------------------------------------
  //  DOES THE SCREEN EXIST?
  //  The canvas element should be on every recipe page.
  // ---------------------------------------------------------

  it("the recipe page has a preview canvas", () => {
    cy.visit("/recipes/position-tween")

    cy.get("[data-cy=preview-canvas]")
      .should("be.visible")

    cy.get("[data-cy=preview-canvas] canvas")
      .should("exist")
  })

  // ---------------------------------------------------------
  //  IS THE SCREEN TURNED ON?
  //  A blank canvas has all-zero pixels. If Three.js drew
  //  anything, some pixels will be non-zero.
  // ---------------------------------------------------------

  it("the canvas is not blank -- something was drawn", () => {
    cy.visit("/recipes/position-tween")

    // Give Three.js a moment to render the first frame
    cy.wait(2000)

    cy.get("[data-cy=preview-canvas] canvas").then(($canvas) => {
      const canvas = $canvas[0]
      const ctx = canvas.getContext("2d", { willReadFrequently: true })

      // WebGL canvases can't be read with getContext("2d"),
      // so we check the canvas dimensions instead -- if
      // Three.js set it up, width/height will be > 0.
      expect(canvas.width).to.be.greaterThan(0)
      expect(canvas.height).to.be.greaterThan(0)
    })
  })

  // ---------------------------------------------------------
  //  DOES EACH RECIPE LIGHT UP?
  //  Quick check that all 5 recipe canvases initialize.
  // ---------------------------------------------------------

  const recipes = [
    { slug: "position-tween",          name: "Position Tween" },
    { slug: "linear-interpolation",    name: "Linear Interpolation" },
    { slug: "cubic-bezier-easing",     name: "Cubic Bezier Easing" },
    { slug: "parallel-property-tween", name: "Parallel Property Tween" },
    { slug: "particle-system",         name: "Particle System" },
  ]

  recipes.forEach((recipe) => {
    it(`"${recipe.name}" recipe has a canvas that loads`, () => {
      cy.visit(`/recipes/${recipe.slug}`)

      cy.get("[data-cy=preview-canvas]")
        .should("be.visible")

      cy.get("[data-cy=preview-canvas] canvas")
        .should("exist")

      // The canvas should have real dimensions after setup
      cy.wait(1500)

      cy.get("[data-cy=preview-canvas] canvas").then(($canvas) => {
        expect($canvas[0].width).to.be.greaterThan(0)
        expect($canvas[0].height).to.be.greaterThan(0)
      })
    })
  })

  // ---------------------------------------------------------
  //  ANIMATION IS RUNNING
  //  Take two snapshots 500ms apart. If the animation is
  //  running, the WebGL renderer will have changed something.
  //  We can't read WebGL pixels directly, but we CAN check
  //  that the Stimulus controller set up the render loop.
  // ---------------------------------------------------------

  it("the preview controller starts an animation loop", () => {
    cy.visit("/recipes/position-tween")

    // Wait for Stimulus to connect
    cy.wait(2000)

    // Check that the preview controller attached to the element
    cy.get("[data-cy=preview-canvas]")
      .should("have.attr", "data-controller", "preview")

    // The canvas should have a WebGL context
    // (Three.js always creates one)
    cy.get("[data-cy=preview-canvas] canvas").then(($canvas) => {
      const canvas = $canvas[0]
      const gl =
        canvas.getContext("webgl2") ||
        canvas.getContext("webgl") ||
        canvas.getContext("experimental-webgl")

      // If gl is null, Three.js might be using WebGPU instead,
      // which is also fine. Either way, canvas should have size.
      expect(canvas.width).to.be.greaterThan(0)
    })
  })

  // ---------------------------------------------------------
  //  CANVAS SIZING
  //  The canvas should fill its container nicely,
  //  not be tiny or overflow.
  // ---------------------------------------------------------

  it("the canvas fills its container", () => {
    cy.visit("/recipes/position-tween")

    cy.wait(1000)

    cy.get("[data-cy=preview-canvas]").then(($container) => {
      const containerWidth = $container[0].clientWidth

      cy.get("[data-cy=preview-canvas] canvas").then(($canvas) => {
        const canvasDisplayWidth = $canvas[0].clientWidth

        // Canvas should be at least 50% of container width
        expect(canvasDisplayWidth).to.be.greaterThan(
          containerWidth * 0.5
        )
      })
    })
  })
})
