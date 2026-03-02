class CreateRecipes < ActiveRecord::Migration[8.1]
  def change
    create_table :recipes do |t|
      t.references :category, null: false, foreign_key: true
      t.string :title
      t.string :slug
      t.integer :position
      t.integer :difficulty
      t.text :concept_explanation
      t.string :math_notation
      t.json :visual_steps
      t.string :preview_type
      t.string :preview_entry
      t.json :tags

      t.timestamps
    end
    add_index :recipes, :slug, unique: true
  end
end
