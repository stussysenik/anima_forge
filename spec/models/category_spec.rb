require "rails_helper"

RSpec.describe Category, type: :model do
  describe "validations" do
    subject { build(:category) }

    it { should validate_presence_of(:name) }
    it { should validate_presence_of(:slug) }
    it { should validate_uniqueness_of(:slug) }
    it { should validate_presence_of(:position) }
    it { should validate_presence_of(:category_theory_name) }
    it { should validate_presence_of(:description) }
    it { should validate_presence_of(:color_token) }
  end

  describe "associations" do
    it { should have_many(:recipes).dependent(:destroy).order(:position) }
  end

  describe "ordering" do
    it "orders by position by default" do
      cat_b = create(:category, position: 2)
      cat_a = create(:category, position: 1)
      expect(Category.all).to eq([cat_a, cat_b])
    end
  end

  describe "#prerequisite_categories" do
    it "returns categories matching prerequisite slugs" do
      cat_a = create(:category, slug: "objects")
      cat_b = create(:category, slug: "morphisms", prerequisites: "objects")
      expect(cat_b.prerequisite_categories).to eq([cat_a])
    end

    it "returns empty array when no prerequisites" do
      cat = create(:category, prerequisites: nil)
      expect(cat.prerequisite_categories).to eq([])
    end
  end
end
