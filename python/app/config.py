from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    rails_api_url: str = "http://localhost:3001/api/v1"
    anthropic_api_key: str = ""
    ai_model: str = "claude-sonnet-4-5-20250929"
    log_level: str = "info"

    model_config = {"env_file": ".env", "env_file_encoding": "utf-8"}


settings = Settings()
