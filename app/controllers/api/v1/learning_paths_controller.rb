module Api
  module V1
    class LearningPathsController < BaseController
      def index
        paths = LearningPath.includes(:from_recipe, :to_recipe).all
        render_envelope(
          paths.map { |lp| path_json(lp) },
          meta: { total: paths.size }
        )
      end

      private

      def path_json(path)
        path.as_json(only: %i[id from_recipe_id to_recipe_id relationship transition_note]).merge(
          "from_recipe" => path.from_recipe.as_json(only: %i[id title slug]),
          "to_recipe" => path.to_recipe.as_json(only: %i[id title slug])
        )
      end
    end
  end
end
