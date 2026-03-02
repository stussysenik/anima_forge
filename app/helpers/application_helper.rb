module ApplicationHelper
  LANG_NAMES = {
    "javascript" => "JavaScript",
    "wgsl" => "WGSL",
    "zig" => "Zig",
    "lua" => "Lua",
    "ruby" => "Ruby"
  }.freeze

  def lang_display_name(lang)
    LANG_NAMES[lang] || lang.capitalize
  end

  def render_markdown(text)
    renderer = Redcarpet::Render::HTML.new(hard_wrap: true, fenced_code_blocks: true)
    markdown = Redcarpet::Markdown.new(renderer, fenced_code_blocks: true, tables: true, autolink: true)
    markdown.render(text).html_safe
  end
end
