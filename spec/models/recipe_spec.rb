require "rails_helper"

RSpec.describe Recipe, type: :model do
  describe "validations" do
    subject { build(:recipe) }

    it { should validate_presence_of(:title) }
    it { should validate_presence_of(:slug) }
    it { should validate_uniqueness_of(:slug) }
    it { should validate_presence_of(:position) }
    it { should validate_inclusion_of(:difficulty).in_range(1..3) }
    it { should validate_presence_of(:preview_type) }
    it { should validate_inclusion_of(:preview_type).in_array(%w[threejs canvas2d remotion]) }
  end

  describe "associations" do
    it { should belong_to(:category) }
    it { should have_many(:code_examples).dependent(:destroy).order(:position) }
    it { should have_many(:parameter_definitions).dependent(:destroy).order(:position) }
    it { should have_many(:outgoing_paths).class_name("LearningPath").with_foreign_key("from_recipe_id").dependent(:destroy) }
    it { should have_many(:incoming_paths).class_name("LearningPath").with_foreign_key("to_recipe_id").dependent(:destroy) }
  end

  describe "#code_for" do
    it "returns code examples for a given language" do
      recipe = create(:recipe)
      js = create(:code_example, recipe: recipe, language: "javascript")
      create(:code_example, recipe: recipe, language: "zig")
      expect(recipe.code_for("javascript")).to eq([js])
    end
  end
end
