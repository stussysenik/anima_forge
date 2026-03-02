Rails.application.routes.draw do
  get "up" => "rails/health#show", as: :rails_health_check

  root "pages#home"

  resources :categories, only: [:index, :show], param: :slug
  resources :recipes, only: [:show], param: :slug
end
