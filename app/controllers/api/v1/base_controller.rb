module Api
  module V1
    class BaseController < ActionController::API
      rescue_from ActiveRecord::RecordNotFound, with: :not_found
      rescue_from ActionController::ParameterMissing, with: :bad_request

      private

      def render_envelope(data, meta: nil)
        body = { data: data }
        body[:meta] = meta if meta
        render json: body
      end

      def not_found(exception)
        render json: { error: exception.message, status: 404 }, status: :not_found
      end

      def bad_request(exception)
        render json: { error: exception.message, status: 400 }, status: :bad_request
      end
    end
  end
end
