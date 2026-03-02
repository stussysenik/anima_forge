class PagesController < ApplicationController
  def home
    @categories = Category.includes(:recipes)
  end
end
