// Particle engine using struct-of-arrays layout for cache efficiency.
// Compiled to wasm32-freestanding for browser use.
const std = @import("std");

const MAX_PARTICLES = 100_000;

// Struct-of-arrays layout for cache-friendly iteration
var positions: [MAX_PARTICLES * 3]f32 = undefined;
var velocities: [MAX_PARTICLES * 3]f32 = undefined;
var colors: [MAX_PARTICLES * 4]f32 = undefined;
var lifetimes: [MAX_PARTICLES]f32 = undefined;
var active_count: u32 = 0;

export fn init_particles(count: u32) void {
    active_count = @min(count, MAX_PARTICLES);
    for (0..active_count) |i| {
        // Start at origin with small random-ish spread using index
        const fi: f32 = @floatFromInt(i);
        const seed = fi * 0.618033988; // golden ratio for distribution
        const angle = seed * 6.283185;

        positions[i * 3 + 0] = @sin(angle) * 0.1;
        positions[i * 3 + 1] = 0.0;
        positions[i * 3 + 2] = @cos(angle) * 0.1;

        velocities[i * 3 + 0] = @sin(angle) * 2.0;
        velocities[i * 3 + 1] = 3.0 + @sin(fi * 0.1) * 2.0;
        velocities[i * 3 + 2] = @cos(angle) * 2.0;

        colors[i * 4 + 0] = 1.0; // r
        colors[i * 4 + 1] = 0.5 + @sin(fi * 0.05) * 0.5; // g
        colors[i * 4 + 2] = 0.2; // b
        colors[i * 4 + 3] = 1.0; // a

        lifetimes[i] = 2.0 + @sin(fi * 0.03) * 1.0;
    }
}

export fn update_particles(dt: f32, gravity: f32, wind_x: f32, wind_z: f32, damping: f32) void {
    for (0..active_count) |i| {
        // Apply forces
        velocities[i * 3 + 0] += wind_x * dt;
        velocities[i * 3 + 1] += gravity * dt;
        velocities[i * 3 + 2] += wind_z * dt;

        // Damping
        velocities[i * 3 + 0] *= (1.0 - damping * dt);
        velocities[i * 3 + 1] *= (1.0 - damping * dt);
        velocities[i * 3 + 2] *= (1.0 - damping * dt);

        // Integrate position
        positions[i * 3 + 0] += velocities[i * 3 + 0] * dt;
        positions[i * 3 + 1] += velocities[i * 3 + 1] * dt;
        positions[i * 3 + 2] += velocities[i * 3 + 2] * dt;

        // Floor collision
        if (positions[i * 3 + 1] < 0.0) {
            positions[i * 3 + 1] = 0.0;
            velocities[i * 3 + 1] *= -0.6; // bounce
        }

        // Fade alpha based on lifetime
        lifetimes[i] -= dt;
        colors[i * 4 + 3] = @max(0.0, lifetimes[i] / 3.0);

        // Respawn dead particles
        if (lifetimes[i] <= 0.0) {
            const fi: f32 = @floatFromInt(i);
            const angle = fi * 0.618033988 * 6.283185;
            positions[i * 3 + 0] = 0.0;
            positions[i * 3 + 1] = 0.0;
            positions[i * 3 + 2] = 0.0;
            velocities[i * 3 + 0] = @sin(angle) * 2.0;
            velocities[i * 3 + 1] = 3.0 + @sin(fi * 0.1) * 2.0;
            velocities[i * 3 + 2] = @cos(angle) * 2.0;
            lifetimes[i] = 2.0 + @sin(fi * 0.03) * 1.0;
            colors[i * 4 + 3] = 1.0;
        }
    }
}

export fn get_positions_ptr() [*]f32 {
    return &positions;
}

export fn get_velocities_ptr() [*]f32 {
    return &velocities;
}

export fn get_colors_ptr() [*]f32 {
    return &colors;
}

export fn get_particle_count() u32 {
    return active_count;
}

// Tests
const testing = std.testing;

test "init_particles sets count" {
    init_particles(100);
    try testing.expectEqual(get_particle_count(), 100);
}

test "update_particles applies gravity" {
    init_particles(1);
    const initial_vy = velocities[1];
    update_particles(0.016, -9.8, 0.0, 0.0, 0.1);
    try testing.expect(velocities[1] < initial_vy);
}

test "max particles clamped" {
    init_particles(MAX_PARTICLES + 100);
    try testing.expectEqual(get_particle_count(), MAX_PARTICLES);
}
