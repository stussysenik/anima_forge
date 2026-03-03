module Api
  module V1
    class RecipesController < BaseController
      def index
        recipes = Recipe.includes(:category).all
        render_envelope(
          recipes.map { |r| recipe_json(r) },
          meta: { total: recipes.size }
        )
      end

      def show
        recipe = Recipe.includes(:code_examples, :parameter_definitions, :category)
                       .find_by!(slug: params[:slug])
        render_envelope(recipe_json(recipe, include_nested: true))
      end

      private

      def recipe_json(recipe, include_nested: false)
        json = recipe.as_json(only: %i[
          id title slug position difficulty concept_explanation
          math_notation preview_type preview_entry tags category_id
        ])
        if include_nested
          json["code_examples"] = recipe.code_examples.map { |ce|
            ce.as_json(only: %i[id language label position source_code explanation runnable runtime])
          }
          json["parameter_definitions"] = recipe.parameter_definitions.map { |pd|
            pd.as_json(only: %i[name label param_type default_value min_value max_value step options unit position])
          }
          json["category"] = recipe.category.as_json(only: %i[id name slug category_theory_name color_token])
        end
        json
      end
    end
  end
end
