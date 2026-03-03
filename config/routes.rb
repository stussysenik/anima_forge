Rails.application.routes.draw do
  get "up" => "rails/health#show", as: :rails_health_check

  root "pages#home"

  resources :categories, only: [:index, :show], param: :slug
  resources :recipes, only: [:show], param: :slug

  # JSON API — scope instead of namespace to avoid Api module conflict (Rails 8)
  scope "/api/v1", module: "api/v1", defaults: { format: :json } do
    resources :categories, only: [:index, :show], param: :slug, as: :api_v1_categories
    resources :recipes, only: [:index, :show], param: :slug, as: :api_v1_recipes
    resources :learning_paths, only: [:index], as: :api_v1_learning_paths

    # AI proxy routes — forwarded to Python FastAPI service
    post "ai/suggest-recipe", to: "ai#suggest_recipe"
    post "ai/generate-code", to: "ai#generate_code"
    post "ai/recommend-paths", to: "ai#recommend_paths"
    post "ai/explain-concept", to: "ai#explain_concept"
  end
end
