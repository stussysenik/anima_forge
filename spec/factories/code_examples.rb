FactoryBot.define do
  factory :code_example do
    recipe
    language { "javascript" }
    sequence(:label) { |n| "Example #{n}" }
    sequence(:position) { |n| n }
    source_code { "const lerp = (a, b, t) => a + (b - a) * t;" }
    explanation { "Linear interpolation between two values." }
    runnable { true }
    runtime { "browser" }
  end
end
