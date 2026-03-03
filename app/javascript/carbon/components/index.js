// Carbon component registry — lazy-loaded by carbon_mount_controller
// Maps data-component attribute values to dynamic imports

const registry = {
  "recipe-data-table": () => import("./RecipeDataTable.jsx"),
  "parameter-form": () => import("./ParameterForm.jsx"),
  "category-nav": () => import("./CategoryNav.jsx"),
  "notification-banner": () => import("./NotificationBanner.jsx"),
  "ai-suggestion-panel": () => import("./AiSuggestionPanel.jsx"),
};

export async function loadComponent(name) {
  const loader = registry[name];
  if (!loader) {
    console.warn(`[Carbon] Unknown component: "${name}"`);
    return null;
  }
  const mod = await loader();
  return mod.default;
}

export const componentNames = Object.keys(registry);
