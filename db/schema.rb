# This file is auto-generated from the current state of the database. Instead
# of editing this file, please use the migrations feature of Active Record to
# incrementally modify your database, and then regenerate this schema definition.
#
# This file is the source Rails uses to define your schema when running `bin/rails
# db:schema:load`. When creating a new database, `bin/rails db:schema:load` tends to
# be faster and is potentially less error prone than running all of your
# migrations from scratch. Old migrations may fail to apply correctly if those
# migrations use external dependencies or application code.
#
# It's strongly recommended that you check this file into your version control system.

ActiveRecord::Schema[8.1].define(version: 2026_03_02_230055) do
  create_table "categories", force: :cascade do |t|
    t.string "category_theory_name"
    t.string "color_token"
    t.datetime "created_at", null: false
    t.text "description"
    t.string "icon"
    t.string "math_concept"
    t.string "name"
    t.integer "position"
    t.string "prerequisites"
    t.string "slug"
    t.datetime "updated_at", null: false
    t.index ["slug"], name: "index_categories_on_slug", unique: true
  end

  create_table "code_examples", force: :cascade do |t|
    t.datetime "created_at", null: false
    t.text "explanation"
    t.string "highlight_lines"
    t.string "label"
    t.string "language"
    t.integer "position"
    t.integer "recipe_id", null: false
    t.boolean "runnable"
    t.string "runtime"
    t.text "source_code"
    t.datetime "updated_at", null: false
    t.index ["recipe_id"], name: "index_code_examples_on_recipe_id"
  end

  create_table "learning_paths", force: :cascade do |t|
    t.datetime "created_at", null: false
    t.integer "from_recipe_id", null: false
    t.string "relationship"
    t.integer "to_recipe_id", null: false
    t.text "transition_note"
    t.datetime "updated_at", null: false
    t.index ["from_recipe_id"], name: "index_learning_paths_on_from_recipe_id"
    t.index ["to_recipe_id"], name: "index_learning_paths_on_to_recipe_id"
  end

  create_table "parameter_definitions", force: :cascade do |t|
    t.datetime "created_at", null: false
    t.string "default_value"
    t.string "label"
    t.float "max_value"
    t.float "min_value"
    t.string "name"
    t.json "options"
    t.string "param_type"
    t.integer "position"
    t.integer "recipe_id", null: false
    t.float "step"
    t.string "unit"
    t.datetime "updated_at", null: false
    t.index ["recipe_id"], name: "index_parameter_definitions_on_recipe_id"
  end

  create_table "recipes", force: :cascade do |t|
    t.integer "category_id", null: false
    t.text "concept_explanation"
    t.datetime "created_at", null: false
    t.integer "difficulty"
    t.string "math_notation"
    t.integer "position"
    t.string "preview_entry"
    t.string "preview_type"
    t.string "slug"
    t.json "tags"
    t.string "title"
    t.datetime "updated_at", null: false
    t.json "visual_steps"
    t.index ["category_id"], name: "index_recipes_on_category_id"
    t.index ["slug"], name: "index_recipes_on_slug", unique: true
  end

  add_foreign_key "code_examples", "recipes"
  add_foreign_key "learning_paths", "recipes", column: "from_recipe_id"
  add_foreign_key "learning_paths", "recipes", column: "to_recipe_id"
  add_foreign_key "parameter_definitions", "recipes"
  add_foreign_key "recipes", "categories"
end
