# Seed 14 categories mapping Category Theory concepts to Animation domains
categories_data = [
  {
    name: "Animation Primitives",
    slug: "objects",
    position: 1,
    math_concept: "Objects are the fundamental building blocks -- position, rotation, scale, opacity.",
    category_theory_name: "Objects",
    description: "Every animation starts with primitives: the irreducible properties you can animate. In category theory, objects are the things that morphisms act on.",
    icon: "cube",
    color_token: "cat-objects"
  },
  {
    name: "Tweens & Transitions",
    slug: "morphisms",
    position: 2,
    math_concept: "Morphisms are structure-preserving maps between objects -- a tween is a morphism from state A to state B.",
    category_theory_name: "Morphisms",
    description: "A tween transforms one animation state into another. Linear interpolation is the simplest morphism: f(t) = A + (B - A) * t.",
    prerequisites: "objects",
    icon: "arrow-right",
    color_token: "cat-morphisms"
  },
  {
    name: "Chaining & Sequencing",
    slug: "composition",
    position: 3,
    math_concept: "Composition combines morphisms: if f: A->B and g: B->C, then g . f: A->C.",
    category_theory_name: "Composition",
    description: "Chaining animations is function composition. A timeline is a composed sequence of tweens, where the output of one feeds the next.",
    prerequisites: "morphisms",
    icon: "link",
    color_token: "cat-composition"
  },
  {
    name: "Hold & Persist",
    slug: "identity",
    position: 4,
    math_concept: "The identity morphism id_A: A->A leaves the object unchanged. For every object, there exists an identity.",
    category_theory_name: "Identity",
    description: "The identity transform holds a value steady. It's the 'do nothing' animation -- but it's essential for composition to work correctly.",
    prerequisites: "objects",
    icon: "pause",
    color_token: "cat-identity"
  },
  {
    name: "Space Mapping",
    slug: "functors",
    position: 5,
    math_concept: "A functor F: C->D maps objects and morphisms between categories while preserving composition.",
    category_theory_name: "Functors",
    description: "Functors map entire animation systems between spaces. Project 3D to 2D, transform coordinate systems, or map one animation domain into another.",
    prerequisites: "composition",
    icon: "map",
    color_token: "cat-functors"
  },
  {
    name: "Easing Functions",
    slug: "natural-transforms",
    position: 6,
    math_concept: "A natural transformation alpha: F => G transforms one functor into another, component by component.",
    category_theory_name: "Natural Transformations",
    description: "Easing functions transform how tweens behave over time. They're natural transformations between the 'linear time' functor and a 'curved time' functor.",
    prerequisites: "morphisms,functors",
    icon: "wave",
    color_token: "cat-natural-transforms"
  },
  {
    name: "Parallel Combinators",
    slug: "products",
    position: 7,
    math_concept: "The product A x B comes with projections pi_1: A x B -> A, pi_2: A x B -> B satisfying a universal property.",
    category_theory_name: "Products",
    description: "Animate multiple properties simultaneously. The product combinator runs animations in parallel -- position AND rotation AND scale, all at once.",
    prerequisites: "morphisms",
    icon: "layers",
    color_token: "cat-products"
  },
  {
    name: "Sequential/Alt Combinators",
    slug: "coproducts",
    position: 8,
    math_concept: "The coproduct A + B comes with injections i_1: A -> A+B, i_2: B -> A+B.",
    category_theory_name: "Coproducts",
    description: "Choose between animation paths. The coproduct combinator branches: play animation A OR animation B based on a condition.",
    prerequisites: "morphisms",
    icon: "git-branch",
    color_token: "cat-coproducts"
  },
  {
    name: "Stateful Sequences",
    slug: "monads",
    position: 9,
    math_concept: "A monad (T, eta, mu) on a category C: T is an endofunctor, eta is unit, mu is multiplication. They compose effects.",
    category_theory_name: "Monads",
    description: "Monads manage stateful animation sequences. Particle systems carry state (position, velocity) through each frame -- that's monadic composition of effects.",
    prerequisites: "functors,natural-transforms",
    icon: "refresh-cw",
    color_token: "cat-monads"
  },
  {
    name: "Effect Pipelines",
    slug: "kleisli",
    position: 10,
    math_concept: "Kleisli arrows a -> T(b) compose via the Kleisli category of a monad T.",
    category_theory_name: "Kleisli Arrows",
    description: "Post-processing chains as Kleisli composition: bloom -> blur -> color-grade. Each effect produces a wrapped result that feeds the next.",
    prerequisites: "monads",
    icon: "filter",
    color_token: "cat-kleisli"
  },
  {
    name: "Encode/Decode Pairs",
    slug: "adjunctions",
    position: 11,
    math_concept: "An adjunction F -| G means there's a natural bijection Hom(F(A), B) ~ Hom(A, G(B)).",
    category_theory_name: "Adjunctions",
    description: "Adjunctions pair encoding with decoding. Keyframes <-> continuous curves, discrete samples <-> smooth interpolation. Every encode has a canonical decode.",
    prerequisites: "functors,natural-transforms",
    icon: "repeat",
    color_token: "cat-adjunctions"
  },
  {
    name: "Universal Recipes",
    slug: "yoneda",
    position: 12,
    math_concept: "The Yoneda lemma: Nat(Hom(A, -), F) ~ F(A). An object is determined by all morphisms into/out of it.",
    category_theory_name: "Yoneda Lemma",
    description: "An animation is fully determined by how it interacts with all other animations. The Yoneda perspective: define animations by their universal interface.",
    prerequisites: "natural-transforms",
    icon: "globe",
    color_token: "cat-yoneda"
  },
  {
    name: "Constraints & Boundaries",
    slug: "limits",
    position: 13,
    math_concept: "Limits and colimits are universal constructions: they satisfy conditions that all other candidates factor through.",
    category_theory_name: "Limits/Colimits",
    description: "Constraints on animations: bounding boxes, collision detection, clipping regions. Limits define boundaries that animations must respect.",
    prerequisites: "products,coproducts",
    icon: "box",
    color_token: "cat-limits"
  },
  {
    name: "Multi-dimensional Animation",
    slug: "enriched",
    position: 14,
    math_concept: "Enriched categories replace Hom-sets with objects from a monoidal category V.",
    category_theory_name: "Enriched Categories",
    description: "When Hom-sets become richer: animations parameterized over color spaces, audio frequencies, or multi-dimensional parameter spaces.",
    prerequisites: "products,monads",
    icon: "palette",
    color_token: "cat-enriched"
  }
]

categories_data.each do |data|
  Category.find_or_create_by!(slug: data[:slug]) do |cat|
    cat.assign_attributes(data)
  end
end

puts "Seeded #{Category.count} categories"

# Seed Recipe 1: Position Tween
objects_cat = Category.find_by!(slug: "objects")

recipe1 = Recipe.find_or_create_by!(slug: "position-tween") do |r|
  r.category = objects_cat
  r.title = "Position Tween"
  r.position = 1
  r.difficulty = 1
  r.concept_explanation = <<~MD
    # Position Tween

    The most fundamental animation: moving an object from point A to point B.

    In category theory terms, a **position** is an object in our animation category.
    A **tween** is a morphism -- a structure-preserving map that transforms one position into another over time.

    ## The Math

    Given start position **A** and end position **B**, the position at time `t` (where `0 <= t <= 1`) is:

    ```
    P(t) = A + (B - A) * t
    ```

    This is **linear interpolation** (lerp) -- the simplest possible tween.

    ## What You'll Learn

    1. Setting up a Three.js scene with WebGPU rendering
    2. Animating position using time-based interpolation
    3. Connecting parameter controls to live animation
    4. The same concept expressed in 5 different languages
  MD
  r.math_notation = "P(t) = A + (B - A) \\cdot t"
  r.preview_type = "threejs"
  r.preview_entry = "recipes/objects/position_tween"
  r.tags = ["beginner", "position", "lerp", "tween"]
end

# Code examples for Recipe 1
CodeExample.find_or_create_by!(recipe: recipe1, language: "javascript", label: "Three.js Implementation") do |ce|
  ce.position = 1
  ce.source_code = <<~JS
    import * as THREE from 'three';

    export function setup(canvas, params) {
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(60, canvas.width / canvas.height, 0.1, 100);
      camera.position.set(0, 2, 5);
      camera.lookAt(0, 0, 0);

      const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
      renderer.setSize(canvas.width, canvas.height);

      // Ground plane
      const ground = new THREE.Mesh(
        new THREE.PlaneGeometry(10, 10),
        new THREE.MeshStandardMaterial({ color: 0x2a2a2a })
      );
      ground.rotation.x = -Math.PI / 2;
      scene.add(ground);

      // Animated sphere
      const sphere = new THREE.Mesh(
        new THREE.SphereGeometry(0.3, 32, 32),
        new THREE.MeshStandardMaterial({ color: 0xe8927c })
      );
      scene.add(sphere);

      // Lighting
      scene.add(new THREE.AmbientLight(0xffffff, 0.4));
      const dirLight = new THREE.DirectionalLight(0xffffff, 0.8);
      dirLight.position.set(5, 5, 5);
      scene.add(dirLight);

      return { scene, camera, renderer, sphere };
    }

    export function animate(ctx, params, time) {
      const { sphere, renderer, scene, camera } = ctx;
      const duration = params.duration || 2.0;
      const startX = params.start_x ?? -3;
      const endX = params.end_x ?? 3;

      // Normalized time with loop
      let t = (time % duration) / duration;
      if (params.loop === 'pingpong') {
        t = t < 0.5 ? t * 2 : 2 - t * 2;
      }

      // Linear interpolation
      const lerp = (a, b, t) => a + (b - a) * t;
      sphere.position.x = lerp(startX, endX, t);

      renderer.render(scene, camera);
    }
  JS
  ce.explanation = "Three.js scene with a sphere that lerps between two x-positions. Uses requestAnimationFrame timing for smooth animation."
  ce.highlight_lines = "42-46"
  ce.runnable = true
  ce.runtime = "browser"
end

CodeExample.find_or_create_by!(recipe: recipe1, language: "wgsl", label: "WGSL Compute Shader") do |ce|
  ce.position = 2
  ce.source_code = <<~WGSL
    // Position tween as a GPU compute shader
    // Each invocation animates one object in a buffer

    struct Params {
      start_x: f32,
      end_x: f32,
      t: f32,          // normalized time [0, 1]
      _padding: f32,
    }

    @group(0) @binding(0) var<uniform> params: Params;
    @group(0) @binding(1) var<storage, read_write> positions: array<vec4f>;

    fn lerp(a: f32, b: f32, t: f32) -> f32 {
      return a + (b - a) * t;
    }

    @compute @workgroup_size(64)
    fn main(@builtin(global_invocation_id) id: vec3u) {
      let idx = id.x;
      if (idx >= arrayLength(&positions)) { return; }

      var pos = positions[idx];
      pos.x = lerp(params.start_x, params.end_x, params.t);
      positions[idx] = pos;
    }
  WGSL
  ce.explanation = "The same lerp on the GPU. Each workgroup thread animates one object, enabling massively parallel position tweening."
  ce.highlight_lines = "15-17"
  ce.runnable = false
  ce.runtime = "browser"
end

CodeExample.find_or_create_by!(recipe: recipe1, language: "zig", label: "Zig WASM (SIMD-ready)") do |ce|
  ce.position = 3
  ce.source_code = <<~ZIG
    // Zig implementation: compiles to WASM for browser use.
    // Generic lerp works with any floating-point type.

    fn lerp(comptime T: type, a: T, b: T, t: T) T {
        return a + (b - a) * t;
    }

    // Exported for WASM -- f32 specialization
    export fn wasm_lerp(a: f32, b: f32, t: f32) f32 {
        return lerp(f32, a, b, t);
    }

    // Batch lerp over an array (SIMD-friendly memory layout)
    export fn batch_lerp(
        starts: [*]const f32,
        ends: [*]const f32,
        t: f32,
        out: [*]f32,
        count: u32,
    ) void {
        for (0..count) |i| {
            out[i] = lerp(f32, starts[i], ends[i], t);
        }
    }

    const std = @import("std");
    const testing = std.testing;

    test "lerp f32" {
        try testing.expectApproxEqAbs(lerp(f32, 0, 10, 0.5), 5.0, 0.001);
    }

    test "lerp f64" {
        try testing.expectApproxEqAbs(lerp(f64, 0, 100, 0.25), 25.0, 0.001);
    }
  ZIG
  ce.explanation = "Zig's comptime generics let us write one lerp that works for f32, f64, or vector types. Compiles to a tiny WASM binary."
  ce.highlight_lines = "4-6"
  ce.runnable = false
  ce.runtime = "wasm"
end

CodeExample.find_or_create_by!(recipe: recipe1, language: "lua", label: "Lua 5.4 (Wasmoon)") do |ce|
  ce.position = 4
  ce.source_code = <<~LUA
    -- Position tween in Lua
    -- Runs in the browser via Wasmoon (Lua 5.4 WASM VM)

    local function lerp(a, b, t)
      return a + (b - a) * t
    end

    -- Animate position over frames
    local function tween_position(start_x, end_x, duration, dt)
      local frames = {}
      local t = 0

      while t <= duration do
        local normalized = t / duration
        local x = lerp(start_x, end_x, normalized)
        table.insert(frames, { time = t, x = x })
        t = t + dt
      end

      return frames
    end

    -- Example: generate keyframes
    local frames = tween_position(-3, 3, 2.0, 1/60)
    for i, f in ipairs(frames) do
      if i <= 5 or i == #frames then
        print(string.format("t=%.3f  x=%.3f", f.time, f.x))
      end
    end
    print(string.format("Total frames: %d", #frames))
  LUA
  ce.explanation = "Lua implementation generates keyframe data. Runs in the browser via Wasmoon -- click 'Run' to execute."
  ce.highlight_lines = "4-6"
  ce.runnable = true
  ce.runtime = "lua_vm"
end

CodeExample.find_or_create_by!(recipe: recipe1, language: "ruby", label: "Ruby (Server-side)") do |ce|
  ce.position = 5
  ce.source_code = <<~RUBY
    # Position tween in Ruby
    # Server-side computation for keyframe generation

    def lerp(a, b, t)
      a + (b - a) * t
    end

    # Generate keyframe data as JSON for the client
    def generate_tween_keyframes(start_x:, end_x:, duration:, fps: 60)
      frame_count = (duration * fps).ceil
      (0..frame_count).map do |frame|
        t = frame.to_f / frame_count
        {
          time: (t * duration).round(4),
          x: lerp(start_x, end_x, t).round(4)
        }
      end
    end

    # Usage
    keyframes = generate_tween_keyframes(
      start_x: -3.0,
      end_x: 3.0,
      duration: 2.0
    )

    puts "Generated \#{keyframes.length} keyframes"
    puts "First: \#{keyframes.first}"
    puts "Mid:   \#{keyframes[keyframes.length / 2]}"
    puts "Last:  \#{keyframes.last}"
  RUBY
  ce.explanation = "Ruby generates keyframe data server-side. Useful for pre-computing animation data or serving via API."
  ce.highlight_lines = "4-6"
  ce.runnable = false
  ce.runtime = "server"
end

# Parameter definitions for Recipe 1
[
  { name: "start_x", label: "Start X", param_type: "range", default_value: "-3", min_value: -5, max_value: 5, step: 0.1, unit: "units", position: 1 },
  { name: "end_x", label: "End X", param_type: "range", default_value: "3", min_value: -5, max_value: 5, step: 0.1, unit: "units", position: 2 },
  { name: "duration", label: "Duration", param_type: "range", default_value: "2.0", min_value: 0.1, max_value: 5, step: 0.1, unit: "s", position: 3 },
  { name: "loop", label: "Loop Mode", param_type: "select", default_value: "repeat", options: { choices: ["repeat", "pingpong", "once"] }, position: 4 }
].each do |param_data|
  ParameterDefinition.find_or_create_by!(recipe: recipe1, name: param_data[:name]) do |pd|
    pd.assign_attributes(param_data)
  end
end

puts "Seeded Recipe 1: #{recipe1.title} with #{recipe1.code_examples.count} code examples, #{recipe1.parameter_definitions.count} parameters"

# =====================
# Recipe 2: Linear Interpolation (Color Lerp)
# =====================
morphisms_cat = Category.find_by!(slug: "morphisms")

recipe2 = Recipe.find_or_create_by!(slug: "linear-interpolation") do |r|
  r.category = morphisms_cat
  r.title = "Linear Interpolation"
  r.position = 1
  r.difficulty = 1
  r.concept_explanation = <<~MD
    # Linear Interpolation (Lerp)

    A **morphism** in our animation category is a function that transforms one state into another.
    The simplest morphism is linear interpolation -- a straight-line path through any space.

    ## Color Space Interpolation

    Colors live in a vector space. Lerping between two colors means interpolating each channel:

    ```
    R(t) = R_a + (R_b - R_a) * t
    G(t) = G_a + (G_b - G_a) * t
    B(t) = B_a + (B_b - B_a) * t
    ```

    This works in RGB, but produces better results in perceptual spaces like HSL or Oklab.
  MD
  r.math_notation = "C(t) = C_a + (C_b - C_a) \\cdot t"
  r.preview_type = "threejs"
  r.preview_entry = "recipes/morphisms/linear_interpolation"
  r.tags = ["beginner", "color", "lerp", "morphism"]
end

CodeExample.find_or_create_by!(recipe: recipe2, language: "javascript", label: "Color Lerp (Three.js)") do |ce|
  ce.position = 1
  ce.source_code = <<~JS
    import * as THREE from 'three';

    export function setup(canvas, params) {
      const scene = new THREE.Scene();
      scene.background = new THREE.Color(0x0a0a0a);

      const camera = new THREE.PerspectiveCamera(60, canvas.width / canvas.height, 0.1, 100);
      camera.position.set(0, 0, 4);

      const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
      renderer.setSize(canvas.width, canvas.height);

      // Two spheres showing start and end colors
      const sphereA = new THREE.Mesh(
        new THREE.SphereGeometry(0.4, 32, 32),
        new THREE.MeshStandardMaterial({ color: 0xff6b6b })
      );
      sphereA.position.x = -1.5;
      scene.add(sphereA);

      const sphereB = new THREE.Mesh(
        new THREE.SphereGeometry(0.4, 32, 32),
        new THREE.MeshStandardMaterial({ color: 0x4ecdc4 })
      );
      sphereB.position.x = 1.5;
      scene.add(sphereB);

      // Center sphere that interpolates
      const sphereC = new THREE.Mesh(
        new THREE.SphereGeometry(0.5, 32, 32),
        new THREE.MeshStandardMaterial({ color: 0xffffff })
      );
      scene.add(sphereC);

      scene.add(new THREE.AmbientLight(0xffffff, 0.5));
      const dirLight = new THREE.DirectionalLight(0xffffff, 0.8);
      dirLight.position.set(3, 5, 3);
      scene.add(dirLight);

      return { scene, camera, renderer, sphereA, sphereB, sphereC };
    }

    export function animate(ctx, params, time) {
      const { sphereC, sphereA, sphereB, renderer, scene, camera } = ctx;

      const colorA = new THREE.Color(params.color_a || '#ff6b6b');
      const colorB = new THREE.Color(params.color_b || '#4ecdc4');

      // Update endpoint sphere colors
      sphereA.material.color.copy(colorA);
      sphereB.material.color.copy(colorB);

      // Animate t or use slider value
      let t = params.t !== undefined ? parseFloat(params.t) : (Math.sin(time) * 0.5 + 0.5);

      // Lerp the color
      const lerpedColor = colorA.clone().lerp(colorB, t);
      sphereC.material.color.copy(lerpedColor);

      // Also lerp position
      sphereC.position.x = -1.5 + 3 * t;

      renderer.render(scene, camera);
    }
  JS
  ce.explanation = "Three.js Color.lerp() interpolates between two colors in RGB space. The center sphere transitions color and position simultaneously."
  ce.runnable = true
  ce.runtime = "browser"
end

CodeExample.find_or_create_by!(recipe: recipe2, language: "zig", label: "Generic Lerp (Zig WASM)") do |ce|
  ce.position = 2
  ce.source_code = <<~ZIG
    // Comptime generic lerp: works for scalars, vectors, colors
    fn lerp(comptime T: type, a: T, b: T, t: T) T {
        return a + (b - a) * t;
    }

    // Color lerp: interpolate RGBA channels independently
    const Color = struct { r: f32, g: f32, b: f32, a: f32 };

    fn colorLerp(a: Color, b: Color, t: f32) Color {
        return Color{
            .r = lerp(f32, a.r, b.r, t),
            .g = lerp(f32, a.g, b.g, t),
            .b = lerp(f32, a.b, b.b, t),
            .a = lerp(f32, a.a, b.a, t),
        };
    }

    // Exported: lerp 4 f32 values at once (r,g,b,a)
    export fn color_lerp(
        ar: f32, ag: f32, ab: f32, aa: f32,
        br: f32, bg: f32, bb: f32, ba: f32,
        t: f32,
        out: [*]f32,
    ) void {
        const result = colorLerp(
            Color{ .r = ar, .g = ag, .b = ab, .a = aa },
            Color{ .r = br, .g = bg, .b = bb, .a = ba },
            t,
        );
        out[0] = result.r;
        out[1] = result.g;
        out[2] = result.b;
        out[3] = result.a;
    }
  ZIG
  ce.explanation = "Zig comptime generics: one lerp function that works for any numeric type. The Color struct lerps each channel independently."
  ce.runnable = false
  ce.runtime = "wasm"
end

CodeExample.find_or_create_by!(recipe: recipe2, language: "lua", label: "Lua Color Lerp") do |ce|
  ce.position = 3
  ce.source_code = <<~LUA
    -- Color interpolation in Lua
    -- Each color is a table { r, g, b }

    local function lerp(a, b, t)
      return a + (b - a) * t
    end

    local function color_lerp(ca, cb, t)
      return {
        r = lerp(ca.r, cb.r, t),
        g = lerp(ca.g, cb.g, t),
        b = lerp(ca.b, cb.b, t)
      }
    end

    -- Interpolate from red to cyan
    local red  = { r = 1.0, g = 0.42, b = 0.42 }
    local cyan = { r = 0.31, g = 0.80, b = 0.77 }

    for i = 0, 10 do
      local t = i / 10
      local c = color_lerp(red, cyan, t)
      print(string.format("t=%.1f  rgb(%.2f, %.2f, %.2f)", t, c.r, c.g, c.b))
    end
  LUA
  ce.explanation = "Lua tables as color structs. Simple and readable -- run to see the color gradient."
  ce.runnable = true
  ce.runtime = "lua_vm"
end

CodeExample.find_or_create_by!(recipe: recipe2, language: "ruby", label: "Ruby Color Lerp") do |ce|
  ce.position = 4
  ce.source_code = <<~RUBY
    # Color interpolation in Ruby
    Color = Struct.new(:r, :g, :b, keyword_init: true)

    def lerp(a, b, t) = a + (b - a) * t

    def color_lerp(ca, cb, t)
      Color.new(
        r: lerp(ca.r, cb.r, t),
        g: lerp(ca.g, cb.g, t),
        b: lerp(ca.b, cb.b, t)
      )
    end

    red  = Color.new(r: 1.0, g: 0.42, b: 0.42)
    cyan = Color.new(r: 0.31, g: 0.80, b: 0.77)

    11.times do |i|
      t = i / 10.0
      c = color_lerp(red, cyan, t)
      puts format("t=%.1f  rgb(%.2f, %.2f, %.2f)", t, c.r, c.g, c.b)
    end
  RUBY
  ce.explanation = "Ruby Struct for type-safe colors. The one-line lerp method uses Ruby 3.1+ shorthand syntax."
  ce.runnable = false
  ce.runtime = "server"
end

CodeExample.find_or_create_by!(recipe: recipe2, language: "wgsl", label: "WGSL Color Lerp") do |ce|
  ce.position = 5
  ce.source_code = <<~WGSL
    // GPU color interpolation -- built into WGSL!
    // mix() is the WGSL equivalent of lerp for vectors.

    struct Params {
      color_a: vec4f,
      color_b: vec4f,
      t: f32,
    }

    @group(0) @binding(0) var<uniform> params: Params;
    @group(0) @binding(1) var<storage, read_write> output: array<vec4f>;

    @compute @workgroup_size(64)
    fn main(@builtin(global_invocation_id) id: vec3u) {
      let idx = id.x;
      if (idx >= arrayLength(&output)) { return; }

      // WGSL built-in: mix(a, b, t) = a * (1-t) + b * t
      output[idx] = mix(params.color_a, params.color_b, params.t);
    }
  WGSL
  ce.explanation = "WGSL has mix() built in -- the GPU's native lerp. No manual channel-by-channel interpolation needed."
  ce.runnable = false
  ce.runtime = "browser"
end

[
  { name: "color_a", label: "Color A", param_type: "color", default_value: "#ff6b6b", position: 1 },
  { name: "color_b", label: "Color B", param_type: "color", default_value: "#4ecdc4", position: 2 },
  { name: "t", label: "t (interpolation)", param_type: "range", default_value: "0.5", min_value: 0, max_value: 1, step: 0.01, position: 3 }
].each do |param_data|
  ParameterDefinition.find_or_create_by!(recipe: recipe2, name: param_data[:name]) do |pd|
    pd.assign_attributes(param_data)
  end
end

puts "Seeded Recipe 2: #{recipe2.title}"

# =====================
# Recipe 3: Cubic Bezier Easing
# =====================
nat_trans_cat = Category.find_by!(slug: "natural-transforms")

recipe3 = Recipe.find_or_create_by!(slug: "cubic-bezier-easing") do |r|
  r.category = nat_trans_cat
  r.title = "Cubic Bezier Easing"
  r.position = 1
  r.difficulty = 2
  r.concept_explanation = <<~MD
    # Cubic Bezier Easing

    Easing functions are **natural transformations** -- they transform the linear-time functor
    into a curved-time functor, changing *how* interpolation progresses without changing *what* is interpolated.

    ## The Bezier Curve

    A cubic bezier with control points P1 and P2 maps time `t` to eased time `e(t)`:

    ```
    B(t) = 3(1-t)^2 * t * P1 + 3(1-t) * t^2 * P2 + t^3
    ```

    The CSS `cubic-bezier(x1, y1, x2, y2)` function uses this exact formula.
  MD
  r.math_notation = "B(t) = 3(1-t)^2 t P_1 + 3(1-t) t^2 P_2 + t^3"
  r.preview_type = "canvas2d"
  r.preview_entry = "recipes/natural_transforms/cubic_bezier"
  r.tags = ["intermediate", "easing", "bezier", "natural-transformation"]
end

CodeExample.find_or_create_by!(recipe: recipe3, language: "javascript", label: "Bezier Curve Editor") do |ce|
  ce.position = 1
  ce.source_code = <<~JS
    // Interactive cubic bezier curve editor
    // Draws the bezier curve and animates a ball along it

    function cubicBezier(t, p1x, p1y, p2x, p2y) {
      // Find t_x via Newton's method
      let guess = t;
      for (let i = 0; i < 8; i++) {
        const x = sampleBezier(guess, p1x, p2x) - t;
        if (Math.abs(x) < 0.0001) break;
        const dx = derivBezier(guess, p1x, p2x);
        if (Math.abs(dx) < 0.0001) break;
        guess -= x / dx;
      }
      return sampleBezier(guess, p1y, p2y);
    }

    function sampleBezier(t, p1, p2) {
      return ((1 - 3 * p2 + 3 * p1) * t + (3 * p2 - 6 * p1)) * t * t + 3 * p1 * t;
    }

    function derivBezier(t, p1, p2) {
      return 3 * (1 - 3 * p2 + 3 * p1) * t * t + 2 * (3 * p2 - 6 * p1) * t + 3 * p1;
    }

    export function setup(canvas) {
      const ctx = canvas.getContext('2d');
      return { ctx, canvas };
    }

    export function animate({ ctx, canvas }, params, time) {
      const w = canvas.width, h = canvas.height;
      const pad = 60;

      ctx.fillStyle = '#0a0a0a';
      ctx.fillRect(0, 0, w, h);

      const p1x = parseFloat(params.cp1_x) || 0.25;
      const p1y = parseFloat(params.cp1_y) || 0.1;
      const p2x = parseFloat(params.cp2_x) || 0.25;
      const p2y = parseFloat(params.cp2_y) || 1.0;

      // Draw curve
      ctx.beginPath();
      ctx.strokeStyle = '#e8927c';
      ctx.lineWidth = 2;
      for (let i = 0; i <= 200; i++) {
        const t = i / 200;
        const x = pad + t * (w - 2 * pad);
        const y = h - pad - cubicBezier(t, p1x, p1y, p2x, p2y) * (h - 2 * pad);
        i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
      }
      ctx.stroke();

      // Draw linear reference
      ctx.beginPath();
      ctx.strokeStyle = '#333';
      ctx.lineWidth = 1;
      ctx.setLineDash([4, 4]);
      ctx.moveTo(pad, h - pad);
      ctx.lineTo(w - pad, pad);
      ctx.stroke();
      ctx.setLineDash([]);

      // Animated ball
      const tt = (time % 2) / 2;
      const eased = cubicBezier(tt, p1x, p1y, p2x, p2y);
      const bx = pad + tt * (w - 2 * pad);
      const by = h - pad - eased * (h - 2 * pad);
      ctx.beginPath();
      ctx.arc(bx, by, 6, 0, Math.PI * 2);
      ctx.fillStyle = '#e8927c';
      ctx.fill();
    }
  JS
  ce.explanation = "Canvas2D bezier curve editor with an animated ball tracing the easing curve."
  ce.runnable = true
  ce.runtime = "browser"
end

[
  { name: "cp1_x", label: "Control Point 1 X", param_type: "range", default_value: "0.25", min_value: 0, max_value: 1, step: 0.01, position: 1 },
  { name: "cp1_y", label: "Control Point 1 Y", param_type: "range", default_value: "0.1", min_value: -0.5, max_value: 1.5, step: 0.01, position: 2 },
  { name: "cp2_x", label: "Control Point 2 X", param_type: "range", default_value: "0.25", min_value: 0, max_value: 1, step: 0.01, position: 3 },
  { name: "cp2_y", label: "Control Point 2 Y", param_type: "range", default_value: "1.0", min_value: -0.5, max_value: 1.5, step: 0.01, position: 4 },
  { name: "easing_preset", label: "Preset", param_type: "select", default_value: "custom", options: { choices: ["custom", "ease", "ease-in", "ease-out", "ease-in-out", "linear"] }, position: 5 }
].each do |param_data|
  ParameterDefinition.find_or_create_by!(recipe: recipe3, name: param_data[:name]) do |pd|
    pd.assign_attributes(param_data)
  end
end

puts "Seeded Recipe 3: #{recipe3.title}"

# =====================
# Recipe 4: Parallel Property Tween
# =====================
products_cat = Category.find_by!(slug: "products")

recipe4 = Recipe.find_or_create_by!(slug: "parallel-property-tween") do |r|
  r.category = products_cat
  r.title = "Parallel Property Tween"
  r.position = 1
  r.difficulty = 2
  r.concept_explanation = <<~MD
    # Parallel Property Tween (Products)

    The **product** in category theory pairs two objects together. In animation,
    this means animating multiple properties *simultaneously*:
    position AND rotation AND scale AND opacity, all at once.

    ## The Product Combinator

    Given tweens `f: A -> A'` and `g: B -> B'`, the product tween is:

    ```
    f x g: (A, B) -> (A', B')
    (f x g)(a, b) = (f(a), g(b))
    ```

    Each property evolves independently but in parallel.
  MD
  r.math_notation = "(f \\times g)(a, b) = (f(a), g(b))"
  r.preview_type = "threejs"
  r.preview_entry = "recipes/products/parallel_property_tween"
  r.tags = ["intermediate", "parallel", "product", "multi-property"]
end

CodeExample.find_or_create_by!(recipe: recipe4, language: "javascript", label: "Multi-Property Tween") do |ce|
  ce.position = 1
  ce.source_code = <<~JS
    import * as THREE from 'three';

    export function setup(canvas) {
      const scene = new THREE.Scene();
      scene.background = new THREE.Color(0x0a0a0a);
      const camera = new THREE.PerspectiveCamera(60, canvas.width / canvas.height, 0.1, 100);
      camera.position.set(0, 2, 5);
      camera.lookAt(0, 0, 0);

      const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
      renderer.setSize(canvas.width, canvas.height);

      // Cube to animate
      const cube = new THREE.Mesh(
        new THREE.BoxGeometry(1, 1, 1),
        new THREE.MeshStandardMaterial({ color: 0x4db8c7, transparent: true })
      );
      scene.add(cube);

      scene.add(new THREE.AmbientLight(0xffffff, 0.5));
      scene.add(new THREE.DirectionalLight(0xffffff, 0.8).translateTo(5, 5, 5));

      return { scene, camera, renderer, cube };
    }

    export function animate(ctx, params, time) {
      const { cube, renderer, scene, camera } = ctx;
      const duration = parseFloat(params.duration) || 2.0;
      const t = ((time % duration) / duration);
      const pingpong = t < 0.5 ? t * 2 : 2 - t * 2;

      const lerp = (a, b, t) => a + (b - a) * t;

      // Product combinator: animate each property in parallel
      if (params.animate_position !== false)
        cube.position.x = lerp(-2, 2, pingpong);

      if (params.animate_rotation !== false)
        cube.rotation.y = lerp(0, Math.PI * 2, t);

      if (params.animate_scale !== false) {
        const s = lerp(0.5, 1.5, pingpong);
        cube.scale.set(s, s, s);
      }

      if (params.animate_opacity !== false)
        cube.material.opacity = lerp(0.3, 1.0, pingpong);

      renderer.render(scene, camera);
    }
  JS
  ce.explanation = "Four properties animated in parallel via the product combinator. Toggle each to see the effect."
  ce.runnable = true
  ce.runtime = "browser"
end

[
  { name: "animate_position", label: "Position", param_type: "toggle", default_value: "true", position: 1 },
  { name: "animate_rotation", label: "Rotation", param_type: "toggle", default_value: "true", position: 2 },
  { name: "animate_scale", label: "Scale", param_type: "toggle", default_value: "true", position: 3 },
  { name: "animate_opacity", label: "Opacity", param_type: "toggle", default_value: "true", position: 4 },
  { name: "duration", label: "Duration", param_type: "range", default_value: "2.0", min_value: 0.5, max_value: 5, step: 0.1, unit: "s", position: 5 },
  { name: "stagger", label: "Stagger", param_type: "range", default_value: "0", min_value: 0, max_value: 0.5, step: 0.05, unit: "s", position: 6 }
].each do |param_data|
  ParameterDefinition.find_or_create_by!(recipe: recipe4, name: param_data[:name]) do |pd|
    pd.assign_attributes(param_data)
  end
end

puts "Seeded Recipe 4: #{recipe4.title}"

# =====================
# Recipe 5: Particle System
# =====================
monads_cat = Category.find_by!(slug: "monads")

recipe5 = Recipe.find_or_create_by!(slug: "particle-system") do |r|
  r.category = monads_cat
  r.title = "Particle System"
  r.position = 1
  r.difficulty = 3
  r.concept_explanation = <<~MD
    # Particle System (Monads)

    A **monad** manages stateful computation. Particle systems are inherently monadic:
    each frame's state depends on the previous frame's state.

    ## The State Monad

    ```
    State s a = s -> (a, s)
    ```

    Each particle carries state (position, velocity, lifetime) that evolves through
    monadic composition: `emit >>= applyForces >>= integrate >>= collide >>= render`

    ## GPU Acceleration

    With WebGPU compute shaders, we can update 10,000+ particles in parallel,
    while the Zig WASM module provides a CPU fallback with struct-of-arrays layout.
  MD
  r.math_notation = "\\text{State}\\;s\\;a = s \\to (a, s)"
  r.preview_type = "threejs"
  r.preview_entry = "recipes/monads/particle_system"
  r.tags = ["advanced", "particles", "monad", "gpu", "wasm"]
end

CodeExample.find_or_create_by!(recipe: recipe5, language: "javascript", label: "Three.js Particles") do |ce|
  ce.position = 1
  ce.source_code = <<~JS
    import * as THREE from 'three';

    const MAX_PARTICLES = 10000;

    export function setup(canvas) {
      const scene = new THREE.Scene();
      scene.background = new THREE.Color(0x0a0a0a);
      const camera = new THREE.PerspectiveCamera(60, canvas.width / canvas.height, 0.1, 100);
      camera.position.set(0, 3, 8);
      camera.lookAt(0, 1, 0);

      const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
      renderer.setSize(canvas.width, canvas.height);

      // Particle geometry (instanced points)
      const geometry = new THREE.BufferGeometry();
      const positions = new Float32Array(MAX_PARTICLES * 3);
      const colors = new Float32Array(MAX_PARTICLES * 4);
      const velocities = new Float32Array(MAX_PARTICLES * 3);
      const lifetimes = new Float32Array(MAX_PARTICLES);

      // Initialize
      for (let i = 0; i < MAX_PARTICLES; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 1 + Math.random() * 3;
        positions[i*3] = 0;
        positions[i*3+1] = 0;
        positions[i*3+2] = 0;
        velocities[i*3] = Math.sin(angle) * speed;
        velocities[i*3+1] = 2 + Math.random() * 4;
        velocities[i*3+2] = Math.cos(angle) * speed;
        colors[i*4] = 1;
        colors[i*4+1] = 0.5 + Math.random() * 0.5;
        colors[i*4+2] = 0.2;
        colors[i*4+3] = 1;
        lifetimes[i] = 1 + Math.random() * 2;
      }

      geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      geometry.setAttribute('color', new THREE.BufferAttribute(colors, 4));

      const material = new THREE.PointsMaterial({
        size: 0.05,
        vertexColors: true,
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });

      const points = new THREE.Points(geometry, material);
      scene.add(points);

      return { scene, camera, renderer, points, positions, velocities, colors, lifetimes };
    }

    export function animate(ctx, params, time) {
      const { points, positions, velocities, colors, lifetimes, renderer, scene, camera } = ctx;
      const dt = 0.016;
      const gravity = parseFloat(params.gravity) || -9.8;
      const wind = parseFloat(params.wind) || 0;
      const damping = parseFloat(params.damping) || 0.1;
      const count = Math.min(parseInt(params.particle_count) || 5000, MAX_PARTICLES);

      // Monadic state update: emit >>= forces >>= integrate >>= collide
      for (let i = 0; i < count; i++) {
        // Apply forces
        velocities[i*3] += wind * dt;
        velocities[i*3+1] += gravity * dt;

        // Damping
        velocities[i*3] *= (1 - damping * dt);
        velocities[i*3+1] *= (1 - damping * dt);
        velocities[i*3+2] *= (1 - damping * dt);

        // Integrate position
        positions[i*3] += velocities[i*3] * dt;
        positions[i*3+1] += velocities[i*3+1] * dt;
        positions[i*3+2] += velocities[i*3+2] * dt;

        // Floor collision
        if (positions[i*3+1] < 0) {
          positions[i*3+1] = 0;
          velocities[i*3+1] *= -0.6;
        }

        // Lifetime & respawn
        lifetimes[i] -= dt;
        colors[i*4+3] = Math.max(0, lifetimes[i] / 3);
        if (lifetimes[i] <= 0) {
          const angle = Math.random() * Math.PI * 2;
          positions[i*3] = 0; positions[i*3+1] = 0; positions[i*3+2] = 0;
          velocities[i*3] = Math.sin(angle) * 2;
          velocities[i*3+1] = 2 + Math.random() * 4;
          velocities[i*3+2] = Math.cos(angle) * 2;
          lifetimes[i] = 1 + Math.random() * 2;
          colors[i*4+3] = 1;
        }
      }

      points.geometry.attributes.position.needsUpdate = true;
      points.geometry.attributes.color.needsUpdate = true;
      points.geometry.setDrawRange(0, count);

      renderer.render(scene, camera);
    }
  JS
  ce.explanation = "10,000 particles with gravity, wind, damping, floor collision, and respawning. Each frame is a monadic state update."
  ce.runnable = true
  ce.runtime = "browser"
end

[
  { name: "particle_count", label: "Particles", param_type: "range", default_value: "5000", min_value: 100, max_value: 10000, step: 100, position: 1 },
  { name: "gravity", label: "Gravity", param_type: "range", default_value: "-9.8", min_value: -20, max_value: 0, step: 0.1, unit: "m/s^2", position: 2 },
  { name: "wind", label: "Wind X", param_type: "range", default_value: "0", min_value: -5, max_value: 5, step: 0.1, unit: "m/s", position: 3 },
  { name: "damping", label: "Damping", param_type: "range", default_value: "0.1", min_value: 0, max_value: 1, step: 0.01, position: 4 },
  { name: "emit_rate", label: "Emit Rate", param_type: "range", default_value: "100", min_value: 10, max_value: 500, step: 10, unit: "/s", position: 5 }
].each do |param_data|
  ParameterDefinition.find_or_create_by!(recipe: recipe5, name: param_data[:name]) do |pd|
    pd.assign_attributes(param_data)
  end
end

puts "Seeded Recipe 5: #{recipe5.title}"

# =====================
# Learning Paths
# =====================
LearningPath.find_or_create_by!(from_recipe: recipe1, to_recipe: recipe2) do |lp|
  lp.relationship = "next"
  lp.transition_note = "Now that you can tween position, apply the same concept to colors."
end

LearningPath.find_or_create_by!(from_recipe: recipe2, to_recipe: recipe3) do |lp|
  lp.relationship = "next"
  lp.transition_note = "Linear interpolation is uniform. Easing curves shape how interpolation progresses."
end

LearningPath.find_or_create_by!(from_recipe: recipe3, to_recipe: recipe4) do |lp|
  lp.relationship = "next"
  lp.transition_note = "Single-property tweens compose into multi-property parallel animations."
end

LearningPath.find_or_create_by!(from_recipe: recipe4, to_recipe: recipe5) do |lp|
  lp.relationship = "next"
  lp.transition_note = "Parallel tweens scale to thousands of particles with stateful physics."
end

puts "Seeded #{LearningPath.count} learning paths"
puts "Done! Total: #{Category.count} categories, #{Recipe.count} recipes, #{CodeExample.count} code examples"
