// Easing functions for animation curves.
// Compiled to wasm32-freestanding for browser use.
const std = @import("std");
const math = std.math;

export fn ease_linear(t: f32) f32 {
    return t;
}

export fn ease_in_quad(t: f32) f32 {
    return t * t;
}

export fn ease_out_quad(t: f32) f32 {
    return t * (2.0 - t);
}

export fn ease_in_out_quad(t: f32) f32 {
    if (t < 0.5) {
        return 2.0 * t * t;
    }
    return -1.0 + (4.0 - 2.0 * t) * t;
}

export fn ease_in_cubic(t: f32) f32 {
    return t * t * t;
}

export fn ease_out_cubic(t: f32) f32 {
    const u = t - 1.0;
    return u * u * u + 1.0;
}

export fn ease_in_out_cubic(t: f32) f32 {
    if (t < 0.5) {
        return 4.0 * t * t * t;
    }
    const u = 2.0 * t - 2.0;
    return 0.5 * u * u * u + 1.0;
}

export fn ease_in_elastic(t: f32) f32 {
    if (t == 0.0 or t == 1.0) return t;
    const p: f32 = 0.3;
    const s = p / 4.0;
    const u = t - 1.0;
    return -math.pow(f32, 2.0, 10.0 * u) * @sin((u - s) * (2.0 * math.pi) / p);
}

export fn ease_out_elastic(t: f32) f32 {
    if (t == 0.0 or t == 1.0) return t;
    const p: f32 = 0.3;
    const s = p / 4.0;
    return math.pow(f32, 2.0, -10.0 * t) * @sin((t - s) * (2.0 * math.pi) / p) + 1.0;
}

export fn ease_out_bounce(t: f32) f32 {
    var x = t;
    if (x < 1.0 / 2.75) {
        return 7.5625 * x * x;
    } else if (x < 2.0 / 2.75) {
        x -= 1.5 / 2.75;
        return 7.5625 * x * x + 0.75;
    } else if (x < 2.5 / 2.75) {
        x -= 2.25 / 2.75;
        return 7.5625 * x * x + 0.9375;
    } else {
        x -= 2.625 / 2.75;
        return 7.5625 * x * x + 0.984375;
    }
}

export fn cubic_bezier(t: f32, p1x: f32, p1y: f32, p2x: f32, p2y: f32) f32 {
    // De Casteljau's algorithm for cubic bezier (0,0) -> (p1x,p1y) -> (p2x,p2y) -> (1,1)
    // First find t_x that maps to our input t on the x-axis via Newton's method
    var guess = t;
    for (0..8) |_| {
        const x = bezier_sample(guess, p1x, p2x) - t;
        if (@abs(x) < 0.0001) break;
        const dx = bezier_derivative(guess, p1x, p2x);
        if (@abs(dx) < 0.0001) break;
        guess -= x / dx;
    }
    return bezier_sample(guess, p1y, p2y);
}

fn bezier_sample(t: f32, p1: f32, p2: f32) f32 {
    // B(t) = 3(1-t)^2*t*p1 + 3(1-t)*t^2*p2 + t^3
    return ((1.0 - 3.0 * p2 + 3.0 * p1) * t + (3.0 * p2 - 6.0 * p1)) * t * t + 3.0 * p1 * t;
}

fn bezier_derivative(t: f32, p1: f32, p2: f32) f32 {
    return 3.0 * (1.0 - 3.0 * p2 + 3.0 * p1) * t * t + 2.0 * (3.0 * p2 - 6.0 * p1) * t + 3.0 * p1;
}

// Tests
const testing = std.testing;

test "ease_linear identity" {
    try testing.expectApproxEqAbs(ease_linear(0.5), 0.5, 0.001);
}

test "ease_in_quad at midpoint" {
    try testing.expectApproxEqAbs(ease_in_quad(0.5), 0.25, 0.001);
}

test "ease_out_bounce boundaries" {
    try testing.expectApproxEqAbs(ease_out_bounce(0.0), 0.0, 0.001);
    try testing.expectApproxEqAbs(ease_out_bounce(1.0), 1.0, 0.001);
}

test "cubic_bezier linear" {
    // cubic_bezier with control points at (0.25, 0.25) and (0.75, 0.75) should be near-linear
    const result = cubic_bezier(0.5, 0.25, 0.25, 0.75, 0.75);
    try testing.expectApproxEqAbs(result, 0.5, 0.05);
}
