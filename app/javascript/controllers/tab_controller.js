import { Controller } from "@hotwired/stimulus"

// Manages language tab switching in the code panel.
// No heavy dependencies -- pure DOM manipulation.
export default class extends Controller {
  static targets = ["tab", "panel"]

  select(event) {
    const index = event.currentTarget.dataset.tabIndex

    this.tabTargets.forEach(tab => {
      tab.setAttribute("aria-selected", tab.dataset.tabIndex === index)
    })

    this.panelTargets.forEach(panel => {
      panel.hidden = panel.dataset.tabIndex !== index
    })
  }
}
