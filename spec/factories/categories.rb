FactoryBot.define do
  factory :category do
    sequence(:name) { |n| "Category #{n}" }
    sequence(:slug) { |n| "category-#{n}" }
    sequence(:position) { |n| n }
    math_concept { "A mathematical concept" }
    category_theory_name { "Objects" }
    description { "Description of the category" }
    icon { "cube" }
    color_token { "cat-objects" }
  end
end
