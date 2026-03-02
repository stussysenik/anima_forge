class Category < ApplicationRecord
  has_many :recipes, -> { order(:position) }, dependent: :destroy

  validates :name, presence: true
  validates :slug, presence: true, uniqueness: true
  validates :position, presence: true
  validates :category_theory_name, presence: true
  validates :description, presence: true
  validates :color_token, presence: true

  default_scope { order(:position) }

  def prerequisite_categories
    return [] if prerequisites.blank?
    slugs = prerequisites.split(",").map(&:strip)
    Category.where(slug: slugs).to_a
  end
end
