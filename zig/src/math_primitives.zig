// Math primitives for animation: lerp, clamp, vector operations.
// Compiled to wasm32-freestanding for browser use.

export fn lerp(a: f32, b: f32, t: f32) f32 {
    return a + (b - a) * t;
}

export fn clamp(value: f32, min_val: f32, max_val: f32) f32 {
    return @max(min_val, @min(max_val, value));
}

export fn vec2_lerp(ax: f32, ay: f32, bx: f32, by: f32, t: f32, out: [*]f32) void {
    out[0] = lerp(ax, bx, t);
    out[1] = lerp(ay, by, t);
}

export fn vec3_lerp(ax: f32, ay: f32, az: f32, bx: f32, by: f32, bz: f32, t: f32, out: [*]f32) void {
    out[0] = lerp(ax, bx, t);
    out[1] = lerp(ay, by, t);
    out[2] = lerp(az, bz, t);
}

export fn vec4_lerp(ax: f32, ay: f32, az: f32, aw: f32, bx: f32, by: f32, bz: f32, bw: f32, t: f32, out: [*]f32) void {
    out[0] = lerp(ax, bx, t);
    out[1] = lerp(ay, by, t);
    out[2] = lerp(az, bz, t);
    out[3] = lerp(aw, bw, t);
}

// Tests (run natively, not in WASM)
const std = @import("std");
const testing = std.testing;

test "lerp basic" {
    try testing.expectApproxEqAbs(lerp(0, 10, 0.5), 5.0, 0.001);
    try testing.expectApproxEqAbs(lerp(0, 10, 0.0), 0.0, 0.001);
    try testing.expectApproxEqAbs(lerp(0, 10, 1.0), 10.0, 0.001);
}

test "clamp" {
    try testing.expectApproxEqAbs(clamp(5.0, 0.0, 10.0), 5.0, 0.001);
    try testing.expectApproxEqAbs(clamp(-1.0, 0.0, 10.0), 0.0, 0.001);
    try testing.expectApproxEqAbs(clamp(15.0, 0.0, 10.0), 10.0, 0.001);
}
