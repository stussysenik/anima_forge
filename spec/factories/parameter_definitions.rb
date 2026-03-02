FactoryBot.define do
  factory :parameter_definition do
    recipe
    name { "duration" }
    label { "Duration" }
    param_type { "range" }
    default_value { "1.0" }
    min_value { 0.1 }
    max_value { 5.0 }
    step { 0.1 }
    unit { "s" }
    sequence(:position) { |n| n }
  end
end
