class LearningPath < ApplicationRecord
  belongs_to :from_recipe, class_name: "Recipe"
  belongs_to :to_recipe, class_name: "Recipe"

  validates :relationship, presence: true, inclusion: { in: %w[next prerequisite extends alternative] }
end
