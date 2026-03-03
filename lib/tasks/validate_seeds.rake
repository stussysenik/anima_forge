namespace :db do
  desc "Export seed data as JSON for validation"
  task export_seeds: :environment do
    data = {
      categories: Category.all.as_json(only: %i[
        id name slug position category_theory_name
        description math_concept icon color_token prerequisites
      ]),
      recipes: Recipe.includes(:code_examples, :parameter_definitions).map { |r|
        r.as_json(only: %i[
          id title slug position difficulty concept_explanation
          math_notation preview_type preview_entry tags category_id
        ]).merge(
          "code_examples" => r.code_examples.as_json(only: %i[
            id language label position source_code explanation runnable runtime
          ]),
          "parameter_definitions" => r.parameter_definitions.as_json(only: %i[
            name label param_type default_value min_value max_value step options unit position
          ])
        )
      },
      learning_paths: LearningPath.all.as_json(only: %i[
        id from_recipe_id to_recipe_id relationship transition_note
      ])
    }

    puts JSON.pretty_generate(data)
  end
end
