class CreateCodeExamples < ActiveRecord::Migration[8.1]
  def change
    create_table :code_examples do |t|
      t.references :recipe, null: false, foreign_key: true
      t.string :language
      t.string :label
      t.integer :position
      t.text :source_code
      t.text :explanation
      t.string :highlight_lines
      t.boolean :runnable
      t.string :runtime

      t.timestamps
    end
  end
end
