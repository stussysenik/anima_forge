require "rails_helper"

RSpec.describe "API V1 Learning Paths", type: :request do
  describe "GET /api/v1/learning_paths" do
    it "returns all learning paths with recipe references" do
      cat = create(:category)
      r1 = create(:recipe, category: cat, slug: "recipe-1")
      r2 = create(:recipe, category: cat, slug: "recipe-2")
      create(:learning_path, from_recipe: r1, to_recipe: r2, relationship: "next")

      get "/api/v1/learning_paths"

      expect(response).to have_http_status(:ok)
      json = JSON.parse(response.body)
      expect(json["data"].length).to eq(1)
      expect(json["meta"]["total"]).to eq(1)

      path = json["data"].first
      expect(path["relationship"]).to eq("next")
      expect(path["from_recipe"]["slug"]).to eq("recipe-1")
      expect(path["to_recipe"]["slug"]).to eq("recipe-2")
    end

    it "returns empty array when no paths exist" do
      get "/api/v1/learning_paths"

      expect(response).to have_http_status(:ok)
      json = JSON.parse(response.body)
      expect(json["data"]).to eq([])
      expect(json["meta"]["total"]).to eq(0)
    end
  end
end
