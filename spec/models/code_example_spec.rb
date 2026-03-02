require "rails_helper"

RSpec.describe CodeExample, type: :model do
  describe "validations" do
    subject { build(:code_example) }

    it { should validate_presence_of(:language) }
    it { should validate_inclusion_of(:language).in_array(%w[javascript wgsl zig lua ruby]) }
    it { should validate_presence_of(:label) }
    it { should validate_presence_of(:source_code) }
    it { should validate_presence_of(:runtime) }
    it { should validate_inclusion_of(:runtime).in_array(%w[browser wasm lua_vm server]) }
  end

  describe "associations" do
    it { should belong_to(:recipe) }
  end
end
