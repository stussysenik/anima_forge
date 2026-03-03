module Api
  module V1
    class CategoriesController < BaseController
      def index
        categories = Category.includes(:recipes).all
        render_envelope(
          categories.map { |c| category_json(c) },
          meta: { total: categories.size }
        )
      end

      def show
        category = Category.includes(recipes: :parameter_definitions).find_by!(slug: params[:slug])
        render_envelope(category_json(category, include_recipes: true))
      end

      private

      def category_json(category, include_recipes: false)
        json = category.as_json(only: %i[
          id name slug position category_theory_name
          description math_concept icon color_token prerequisites
        ])
        if include_recipes
          json["recipes"] = category.recipes.map { |r| recipe_summary(r) }
        else
          json["recipe_count"] = category.recipes.size
        end
        json
      end

      def recipe_summary(recipe)
        recipe.as_json(only: %i[id title slug position difficulty preview_type tags])
      end
    end
  end
end
