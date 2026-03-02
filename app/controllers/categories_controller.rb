class CategoriesController < ApplicationController
  def index
    @categories = Category.includes(:recipes)
  end

  def show
    @category = Category.includes(recipes: :parameter_definitions).find_by!(slug: params[:slug])
  end
end
