class Recipe < ApplicationRecord
  belongs_to :category
  has_many :code_examples, -> { order(:position) }, dependent: :destroy
  has_many :parameter_definitions, -> { order(:position) }, dependent: :destroy
  has_many :outgoing_paths, class_name: "LearningPath", foreign_key: "from_recipe_id", dependent: :destroy
  has_many :incoming_paths, class_name: "LearningPath", foreign_key: "to_recipe_id", dependent: :destroy

  validates :title, presence: true
  validates :slug, presence: true, uniqueness: true
  validates :position, presence: true
  validates :difficulty, inclusion: { in: 1..3 }
  validates :preview_type, presence: true, inclusion: { in: %w[threejs canvas2d remotion] }

  def code_for(language)
    code_examples.where(language: language).to_a
  end
end
