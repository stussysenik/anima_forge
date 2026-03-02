class RecipesController < ApplicationController
  def show
    @recipe = Recipe.includes(:code_examples, :parameter_definitions, :category).find_by!(slug: params[:slug])
    @category = @recipe.category
    @code_examples = @recipe.code_examples.group_by(&:language)
    @parameters = @recipe.parameter_definitions
    @languages = %w[javascript wgsl zig lua ruby] & @code_examples.keys
  end
end
