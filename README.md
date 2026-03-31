# AnimaForge

![Demo](demo.gif)


> **The Algebra of Animation** — Learn animation through category theory.

[![Ruby](https://img.shields.io/badge/Ruby-4.0-CC342D?logo=ruby&logoColor=white)](https://www.ruby-lang.org/)
[![Rails](https://img.shields.io/badge/Rails-8.1-D30001?logo=rubyonrails&logoColor=white)](https://rubyonrails.org/)
[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)](https://react.dev/)
[![Carbon](https://img.shields.io/badge/Carbon_Design-v11-161616?logo=ibm&logoColor=white)](https://carbondesignsystem.com/)
[![Python](https://img.shields.io/badge/Python-3.13-3776AB?logo=python&logoColor=white)](https://python.org/)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.115-009688?logo=fastapi&logoColor=white)](https://fastapi.tiangolo.com/)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

[![RSpec](https://img.shields.io/badge/RSpec-55_passing-brightgreen?logo=ruby&logoColor=white)](#testing)
[![Cypress](https://img.shields.io/badge/Cypress-76_passing-brightgreen?logo=cypress&logoColor=white)](#testing)
[![Pytest](https://img.shields.io/badge/Pytest-11_passing-brightgreen?logo=pytest&logoColor=white)](#testing)
[![Storybook](https://img.shields.io/badge/Storybook-5_stories-FF4785?logo=storybook&logoColor=white)](#storybook)

---

Interactive recipes in five languages show how animation primitives compose into complex systems — from GPU shaders to particle physics. Each recipe maps a category theory concept to a hands-on animation technique.

![AnimaForge Home](docs/screenshots/home.png)

## Features

### Multi-Language Code Examples

Every recipe includes working code in **5 languages**, each targeting a different runtime:

| Language | Runtime | Use Case |
|----------|---------|----------|
| JavaScript | Browser | Three.js / Canvas2D |
| WGSL | WebGPU | GPU compute shaders |
| Zig | WASM | SIMD-optimized math |
| Lua | Wasmoon VM | Scripting engine |
| Ruby | Server | Keyframe generation |

![Code Panel](docs/screenshots/code-panel.png)

### Interactive Parameter Controls

Live sliders, color pickers, toggles, and dropdowns drive animation previews in real-time.

![Recipe Page](docs/screenshots/recipe.png)

### Category Theory → Animation

14 categories map abstract math to concrete animation techniques:

| # | Category | Animation Concept |
|---|----------|-------------------|
| 1 | Objects | Animation primitives |
| 2 | Morphisms | Tweens & transitions |
| 3 | Composition | Chaining sequences |
| 4 | Identity | Hold & persist |
| 5 | Functors | Space mapping |
| 6 | Natural Transformations | Easing functions |
| 7 | Products | Parallel combinators |
| 8 | Coproducts | Sequential combinators |
| 9 | Monads | Stateful sequences |
| 10 | Kleisli Arrows | Effect pipelines |
| 11 | Adjunctions | Encode/decode pairs |
| 12 | Yoneda Lemma | Universal recipes |
| 13 | Limits/Colimits | Constraints |
| 14 | Enriched Categories | Multi-dimensional animation |

![Category Page](docs/screenshots/category.png)

### Carbon Design System

IBM Carbon components mount alongside existing views — sortable DataTables, structured parameter forms, tree navigation, and notification banners.

### AI-Powered Suggestions (DSPy)

A Python FastAPI service with DSPy modules provides:
- **Recipe generation** — suggest new recipes for any category
- **Code generation** — generate code in any of the 5 languages
- **Learning path recommendations** — optimal recipe ordering
- **Concept explanation** — plain English + analogies

### Storybook Component Library

All Carbon components are documented with interactive stories.

![Storybook](docs/screenshots/storybook.png)

---

## Architecture

```
┌─────────────────────────────────────────────────┐
│  Browser                                        │
│  ┌──────────┐  ┌──────────┐  ┌───────────────┐ │
│  │ Stimulus  │  │ React +  │  │ Three.js /    │ │
│  │Controllers│  │ Carbon   │  │ Canvas2D /    │ │
│  │           │  │Components│  │ Remotion      │ │
│  └──────────┘  └──────────┘  └───────────────┘ │
│        │              │              │          │
│  ┌─────┴──────────────┴──────────────┘          │
│  │  Zod Schemas + fetchValidated()              │
│  └──────────────────┬───────────────────────────┘
│                     │
├─────────────────────┼───────────────────────────┤
│  Rails 8.1          │                           │
│  ┌──────────────────┴────────────────────────┐  │
│  │  /api/v1/categories, recipes, paths       │  │
│  │  /api/v1/ai/* (proxy → Python)            │  │
│  └──────────────────┬────────────────────────┘  │
│                     │                           │
├─────────────────────┼───────────────────────────┤
│  Python FastAPI     │  (optional)               │
│  ┌──────────────────┴────────────────────────┐  │
│  │  DSPy Modules: recipe_generator,          │  │
│  │  code_generator, path_recommender,        │  │
│  │  concept_explainer                        │  │
│  └───────────────────────────────────────────┘  │
└─────────────────────────────────────────────────┘
```

## Quick Start

### Prerequisites

- Ruby 4.0+ / Rails 8.1
- Node.js 22+
- Python 3.13+ (optional, for AI features)

### Setup

```bash
git clone https://github.com/stussysenik/anima_forge.git
cd anima_forge

# Ruby
bundle install

# JavaScript
npm install

# Database
bin/rails db:create db:migrate db:seed

# Python AI service (optional)
cd python && python3 -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt
cp .env.example .env  # add your ANTHROPIC_API_KEY
cd ..
```

### Run

```bash
# All services (Rails + JS + CSS + AI)
bin/dev

# Or individually:
bin/rails server                                        # http://localhost:3000
node esbuild.config.mjs --watch                         # JS bundler
cd python && uvicorn app.main:app --reload --port 8000  # AI service
```

### Storybook

```bash
npx storybook dev -p 6006   # http://localhost:6006
```

---

## Testing

### RSpec (55 tests)

```bash
bundle exec rspec
```

Model specs, request specs, and API endpoint specs.

### Cypress (76 tests)

```bash
npx cypress run          # headless
npx cypress open         # interactive
```

E2E tests covering navigation, preview canvas, parameter controls, code tabs, recipe content, and Carbon components.

### Pytest (11 tests)

```bash
cd python && source .venv/bin/activate
pytest tests/ -v
```

Health endpoint, CORS, request validation, and Pydantic schema tests.

---

## Branch Strategy

```
main
  └── feature/layer1-carbon-design-system   # Carbon UI components
        └── feature/layer2-zod-schemas       # Zod + JSON API
              └── feature/layer3-python-dspy  # Python AI + Storybook
```

## API Endpoints

### JSON API

| Method | Path | Description |
|--------|------|-------------|
| GET | `/api/v1/categories` | List all categories |
| GET | `/api/v1/categories/:slug` | Category with recipes |
| GET | `/api/v1/recipes` | List all recipes |
| GET | `/api/v1/recipes/:slug` | Recipe with code + params |
| GET | `/api/v1/learning_paths` | All learning paths |

### AI Proxy (requires Python service)

| Method | Path | Description |
|--------|------|-------------|
| POST | `/api/v1/ai/suggest-recipe` | Generate recipe for category |
| POST | `/api/v1/ai/generate-code` | Generate code in any language |
| POST | `/api/v1/ai/recommend-paths` | Suggest learning paths |
| POST | `/api/v1/ai/explain-concept` | Explain concept with analogy |

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Backend | Rails 8.1, SQLite, Puma |
| Frontend | Stimulus, React 19, Tailwind CSS 4 |
| UI Components | IBM Carbon Design System v11 |
| Code Editor | CodeMirror 6 |
| 3D Rendering | Three.js |
| Video | Remotion |
| WASM | Zig (SIMD), Wasmoon (Lua VM) |
| Bundler | esbuild |
| Validation | Zod (JS), Pydantic (Python) |
| AI | FastAPI, DSPy, Claude |
| Testing | RSpec, Cypress, Pytest, Storybook |

---

Built with category theory and love.
