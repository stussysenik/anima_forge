require "rails_helper"

RSpec.describe "Recipes", type: :request do
  describe "GET /recipes/:slug" do
    it "shows a recipe with code examples and parameters" do
      cat = create(:category)
      recipe = create(:recipe, category: cat, title: "Position Tween", slug: "position-tween")
      create(:code_example, recipe: recipe, language: "javascript", label: "Three.js")
      create(:parameter_definition, recipe: recipe, name: "duration")

      get recipe_path(recipe.slug)
      expect(response).to have_http_status(:ok)
      expect(response.body).to include("Position Tween")
      expect(response.body).to include("javascript")
    end
  end
end
