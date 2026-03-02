require "rails_helper"

RSpec.describe ParameterDefinition, type: :model do
  describe "validations" do
    subject { build(:parameter_definition) }

    it { should validate_presence_of(:name) }
    it { should validate_presence_of(:label) }
    it { should validate_presence_of(:param_type) }
    it { should validate_inclusion_of(:param_type).in_array(%w[range number select color toggle]) }
    it { should validate_presence_of(:default_value) }
  end

  describe "associations" do
    it { should belong_to(:recipe) }
  end

  describe "#to_stimulus_data" do
    it "returns hash suitable for Stimulus values" do
      param = build(:parameter_definition, name: "speed", default_value: "2.0", min_value: 0, max_value: 10, step: 0.5)
      data = param.to_stimulus_data
      expect(data[:name]).to eq("speed")
      expect(data[:default]).to eq("2.0")
      expect(data[:min]).to eq(0)
      expect(data[:max]).to eq(10)
    end
  end
end
