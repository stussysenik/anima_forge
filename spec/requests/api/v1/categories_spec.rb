require "rails_helper"

RSpec.describe "API V1 Categories", type: :request do
  describe "GET /api/v1/categories" do
    it "returns all categories in an envelope" do
      create(:category, name: "Animation Primitives", slug: "objects")
      create(:category, name: "Tweens & Transitions", slug: "morphisms")

      get "/api/v1/categories"

      expect(response).to have_http_status(:ok)
      json = JSON.parse(response.body)
      expect(json).to have_key("data")
      expect(json).to have_key("meta")
      expect(json["data"].length).to eq(2)
      expect(json["meta"]["total"]).to eq(2)
    end

    it "includes recipe_count for each category" do
      cat = create(:category, slug: "objects")
      create(:recipe, category: cat)

      get "/api/v1/categories"

      json = JSON.parse(response.body)
      expect(json["data"].first["recipe_count"]).to eq(1)
    end
  end

  describe "GET /api/v1/categories/:slug" do
    it "returns a category with nested recipes" do
      cat = create(:category, slug: "objects", category_theory_name: "Objects")
      create(:recipe, category: cat, title: "Position Tween", slug: "position-tween")

      get "/api/v1/categories/objects"

      expect(response).to have_http_status(:ok)
      json = JSON.parse(response.body)
      expect(json["data"]["category_theory_name"]).to eq("Objects")
      expect(json["data"]["recipes"].length).to eq(1)
      expect(json["data"]["recipes"].first["title"]).to eq("Position Tween")
    end

    it "returns 404 for unknown slug" do
      get "/api/v1/categories/nonexistent"

      expect(response).to have_http_status(:not_found)
      json = JSON.parse(response.body)
      expect(json).to have_key("error")
    end
  end
end
