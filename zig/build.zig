const std = @import("std");

pub fn build(b: *std.Build) void {
    const optimize = b.standardOptimizeOption(.{});

    const wasm_target = b.resolveTargetQuery(.{
        .cpu_arch = .wasm32,
        .os_tag = .freestanding,
    });

    // Math primitives library (lerp, vectors, SIMD)
    const math_mod = b.createModule(.{
        .root_source_file = b.path("src/math_primitives.zig"),
        .target = wasm_target,
        .optimize = optimize,
    });
    const math_primitives = b.addExecutable(.{
        .name = "math_primitives",
        .root_module = math_mod,
    });
    math_primitives.entry = .disabled;
    math_primitives.rdynamic = true;

    // Easing functions library (comptime lookup tables)
    const easing_mod = b.createModule(.{
        .root_source_file = b.path("src/easing_functions.zig"),
        .target = wasm_target,
        .optimize = optimize,
    });
    const easing_functions = b.addExecutable(.{
        .name = "easing_functions",
        .root_module = easing_mod,
    });
    easing_functions.entry = .disabled;
    easing_functions.rdynamic = true;

    // Particle engine library (struct-of-arrays physics)
    const particle_mod = b.createModule(.{
        .root_source_file = b.path("src/particle_engine.zig"),
        .target = wasm_target,
        .optimize = optimize,
    });
    const particle_engine = b.addExecutable(.{
        .name = "particle_engine",
        .root_module = particle_mod,
    });
    particle_engine.entry = .disabled;
    particle_engine.rdynamic = true;

    // Install WASM artifacts
    b.installArtifact(math_primitives);
    b.installArtifact(easing_functions);
    b.installArtifact(particle_engine);

    // Native test targets (need host target for running)
    const native_target = b.resolveTargetQuery(.{});

    const math_tests = b.addTest(.{
        .root_module = b.createModule(.{
            .root_source_file = b.path("src/math_primitives.zig"),
            .target = native_target,
        }),
    });
    const easing_tests = b.addTest(.{
        .root_module = b.createModule(.{
            .root_source_file = b.path("src/easing_functions.zig"),
            .target = native_target,
        }),
    });
    const particle_tests = b.addTest(.{
        .root_module = b.createModule(.{
            .root_source_file = b.path("src/particle_engine.zig"),
            .target = native_target,
        }),
    });

    const test_step = b.step("test", "Run unit tests");
    test_step.dependOn(&b.addRunArtifact(math_tests).step);
    test_step.dependOn(&b.addRunArtifact(easing_tests).step);
    test_step.dependOn(&b.addRunArtifact(particle_tests).step);
}
