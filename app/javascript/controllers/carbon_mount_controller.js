import { Controller } from "@hotwired/stimulus";
import { createRoot } from "react-dom/client";

// Lazy-load Carbon CSS once on first mount
let cssLoaded = false;
function ensureCarbonCSS() {
  if (cssLoaded) return;
  cssLoaded = true;

  // Inject Carbon's pre-compiled CSS into the document
  const link = document.createElement("link");
  link.rel = "stylesheet";
  link.href = "https://unpkg.com/@carbon/styles/css/styles.min.css";
  link.dataset.carbonPortal = "";
  document.head.appendChild(link);
}

/**
 * Stimulus controller that mounts React + Carbon components into the DOM.
 *
 * Usage:
 *   <div data-controller="carbon-mount"
 *        data-carbon-mount-component-value="recipe-data-table"
 *        data-carbon-mount-props-value='{"recipes": [...]}'>
 *   </div>
 */
export default class CarbonMountController extends Controller {
  static values = {
    component: String,
    props: { type: Object, default: {} },
  };

  async connect() {
    ensureCarbonCSS();

    const { loadComponent } = await import("../carbon/components/index.js");
    const Component = await loadComponent(this.componentValue);

    if (!Component) return;

    // Wrap in Carbon scope class
    this.element.classList.add("cds--scope");

    this.root = createRoot(this.element);
    this.root.render(<Component {...this.propsValue} />);
  }

  disconnect() {
    if (this.root) {
      this.root.unmount();
      this.root = null;
    }
  }

  propsValueChanged() {
    if (this.root) {
      import("../carbon/components/index.js").then(({ loadComponent }) => {
        loadComponent(this.componentValue).then((Component) => {
          if (Component) {
            this.root.render(<Component {...this.propsValue} />);
          }
        });
      });
    }
  }
}
