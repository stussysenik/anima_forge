module Api
  module V1
    class AiController < BaseController
      AI_SERVICE_URL = ENV.fetch("AI_SERVICE_URL", "http://localhost:8000")

      def suggest_recipe
        proxy_to_ai("/ai/suggest-recipe")
      end

      def generate_code
        proxy_to_ai("/ai/generate-code")
      end

      def recommend_paths
        proxy_to_ai("/ai/recommend-paths")
      end

      def explain_concept
        proxy_to_ai("/ai/explain-concept")
      end

      private

      def proxy_to_ai(path)
        conn = Faraday.new(url: AI_SERVICE_URL) do |f|
          f.request :json
          f.response :json
          f.adapter Faraday.default_adapter
        end

        response = conn.post(path) do |req|
          req.body = request.body.read
          req.headers["Content-Type"] = "application/json"
        end

        render json: response.body, status: response.status
      rescue Faraday::ConnectionFailed
        render json: {
          error: "AI service unavailable. Start it with: cd python && uvicorn app.main:app --port 8000",
          status: 503
        }, status: :service_unavailable
      rescue Faraday::TimeoutError
        render json: { error: "AI service timed out", status: 504 }, status: :gateway_timeout
      end
    end
  end
end
