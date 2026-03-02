FactoryBot.define do
  factory :learning_path do
    association :from_recipe, factory: :recipe
    association :to_recipe, factory: :recipe
    relationship { "next" }
    transition_note { "Continue to the next concept." }
  end
end
