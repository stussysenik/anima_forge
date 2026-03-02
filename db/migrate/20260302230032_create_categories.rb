class CreateCategories < ActiveRecord::Migration[8.1]
  def change
    create_table :categories do |t|
      t.string :name
      t.string :slug
      t.integer :position
      t.string :math_concept
      t.string :category_theory_name
      t.text :description
      t.string :prerequisites
      t.string :icon
      t.string :color_token

      t.timestamps
    end
    add_index :categories, :slug, unique: true
  end
end
