class CreateLearningPaths < ActiveRecord::Migration[8.1]
  def change
    create_table :learning_paths do |t|
      t.references :from_recipe, null: false, foreign_key: { to_table: :recipes }
      t.references :to_recipe, null: false, foreign_key: { to_table: :recipes }
      t.string :relationship
      t.text :transition_note

      t.timestamps
    end
  end
end
