import { Controller } from "@hotwired/stimulus"

// Lazy-loads CodeMirror 6 and initializes an editor instance.
// Falls back to <pre><code> until CodeMirror is ready.
export default class extends Controller {
  static values = {
    language: String,
    readonly: { type: Boolean, default: true },
    code: String
  }

  async connect() {
    // Only upgrade to CodeMirror if in viewport (lazy)
    if ("IntersectionObserver" in window) {
      this.observer = new IntersectionObserver(entries => {
        if (entries[0].isIntersecting) {
          this.observer.disconnect()
          this.#initEditor()
        }
      })
      this.observer.observe(this.element)
    } else {
      this.#initEditor()
    }
  }

  disconnect() {
    this.observer?.disconnect()
    this.editor?.destroy()
  }

  async #initEditor() {
    try {
      const [
        { EditorView, keymap, lineNumbers, highlightActiveLine, highlightSpecialChars },
        { EditorState },
        { oneDark },
        langModule
      ] = await Promise.all([
        import("@codemirror/view"),
        import("@codemirror/state"),
        import("@codemirror/theme-one-dark"),
        this.#loadLanguage()
      ])

      const extensions = [
        lineNumbers(),
        highlightActiveLine(),
        highlightSpecialChars(),
        oneDark,
        EditorState.readOnly.of(this.readonlyValue),
        EditorView.lineWrapping,
      ]

      if (langModule) {
        extensions.push(langModule)
      }

      // Clear the fallback <pre> content
      const pre = this.element.querySelector("pre")
      if (pre) pre.remove()

      this.editor = new EditorView({
        state: EditorState.create({
          doc: this.codeValue || "",
          extensions,
        }),
        parent: this.element,
      })
    } catch (e) {
      console.warn("[code-editor] Failed to load CodeMirror:", e)
      // Fallback: keep the <pre> element
    }
  }

  async #loadLanguage() {
    switch (this.languageValue) {
      case "javascript":
        return (await import("@codemirror/lang-javascript")).javascript()
      case "ruby":
      case "lua":
        // Use Python mode as a decent fallback for Ruby/Lua syntax
        return (await import("@codemirror/lang-python")).python()
      default:
        return null
    }
  }
}
