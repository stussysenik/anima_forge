class CreateParameterDefinitions < ActiveRecord::Migration[8.1]
  def change
    create_table :parameter_definitions do |t|
      t.references :recipe, null: false, foreign_key: true
      t.string :name
      t.string :label
      t.string :param_type
      t.string :default_value
      t.float :min_value
      t.float :max_value
      t.float :step
      t.json :options
      t.string :unit
      t.integer :position

      t.timestamps
    end
  end
end
