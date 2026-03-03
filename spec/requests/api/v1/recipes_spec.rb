require "rails_helper"

RSpec.describe "API V1 Recipes", type: :request do
  describe "GET /api/v1/recipes" do
    it "returns all recipes in an envelope" do
      cat = create(:category)
      create(:recipe, category: cat, title: "Position Tween", slug: "position-tween")

      get "/api/v1/recipes"

      expect(response).to have_http_status(:ok)
      json = JSON.parse(response.body)
      expect(json).to have_key("data")
      expect(json["data"].length).to eq(1)
      expect(json["meta"]["total"]).to eq(1)
    end
  end

  describe "GET /api/v1/recipes/:slug" do
    it "returns a recipe with nested code_examples and parameter_definitions" do
      cat = create(:category)
      recipe = create(:recipe, category: cat, title: "Position Tween", slug: "position-tween")
      create(:code_example, recipe: recipe, language: "javascript", label: "Three.js Setup")
      create(:parameter_definition, recipe: recipe, name: "duration", param_type: "range")

      get "/api/v1/recipes/position-tween"

      expect(response).to have_http_status(:ok)
      json = JSON.parse(response.body)
      data = json["data"]

      expect(data["title"]).to eq("Position Tween")
      expect(data["code_examples"].length).to eq(1)
      expect(data["code_examples"].first["language"]).to eq("javascript")
      expect(data["parameter_definitions"].length).to eq(1)
      expect(data["parameter_definitions"].first["name"]).to eq("duration")
      expect(data).to have_key("category")
    end

    it "returns 404 for unknown slug" do
      get "/api/v1/recipes/nonexistent"

      expect(response).to have_http_status(:not_found)
    end
  end
end
