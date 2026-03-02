FactoryBot.define do
  factory :recipe do
    category
    sequence(:title) { |n| "Recipe #{n}" }
    sequence(:slug) { |n| "recipe-#{n}" }
    sequence(:position) { |n| n }
    difficulty { 1 }
    concept_explanation { "# Explanation\n\nThis is the concept." }
    math_notation { "f(x) = x" }
    preview_type { "threejs" }
    preview_entry { "recipes/objects/position_tween" }
    tags { ["beginner", "position"] }
  end
end
