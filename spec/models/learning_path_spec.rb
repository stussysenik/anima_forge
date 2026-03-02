require "rails_helper"

RSpec.describe LearningPath, type: :model do
  describe "validations" do
    subject { build(:learning_path) }

    it { should validate_presence_of(:relationship) }
    it { should validate_inclusion_of(:relationship).in_array(%w[next prerequisite extends alternative]) }
  end

  describe "associations" do
    it { should belong_to(:from_recipe).class_name("Recipe") }
    it { should belong_to(:to_recipe).class_name("Recipe") }
  end
end
