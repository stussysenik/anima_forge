require "rails_helper"

RSpec.describe "Categories", type: :request do
  describe "GET /categories" do
    it "lists all categories" do
      create(:category, name: "Animation Primitives", slug: "objects")
      get categories_path
      expect(response).to have_http_status(:ok)
      expect(response.body).to include("Animation Primitives")
    end
  end

  describe "GET /categories/:slug" do
    it "shows a category with its recipes" do
      cat = create(:category, name: "Animation Primitives", slug: "objects")
      create(:recipe, category: cat, title: "Position Tween", slug: "position-tween")
      get category_path(cat.slug)
      expect(response).to have_http_status(:ok)
      expect(response.body).to include("Position Tween")
    end
  end
end
