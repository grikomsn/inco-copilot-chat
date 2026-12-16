import assert from "node:assert/strict";
import test from "node:test";
import { reasoningProfile } from "./reasoning";

test("offers Off only where a reasoning-free answer was observed", () => {
  for (const id of ["kimi-k3.1-pro:fast", "kimi-k3.1-pro:standard", "deepseek-v4.1-flash", "deepseek-v4.1-flash:fast", "minimax-m3.1-flash"]) {
    assert.ok(reasoningProfile(id, undefined, true)?.efforts.includes("none"));
  }
  for (const id of ["glm-5.3-flash", "glm-5.3-flash:fast", "minimax-m3.1-flash:fast"]) {
    assert.equal(reasoningProfile(id, undefined, true)?.efforts.includes("none"), false);
  }
});

test("does not generalize hosted effort acceptance across Kimi routes", () => {
  assert.ok(reasoningProfile("kimi-k3.1-pro:fast", undefined, true)?.efforts.includes("minimal"));
  assert.ok(reasoningProfile("kimi-k3.1-pro:standard", undefined, true)?.efforts.includes("minimal"));
  assert.deepEqual(reasoningProfile("glm-5.3-flash", undefined, true)?.efforts, ["low", "high", "max"]);
});

test("unprobed IDs keep server defaults and explicit live lists remain authoritative", () => {
  assert.equal(reasoningProfile("private-chat", undefined, true), undefined);
  assert.deepEqual(reasoningProfile("kimi-k3.1-pro:standard", ["low", "bad", "high", "low"], true)?.efforts, ["low", "high"]);
  assert.equal(reasoningProfile("kimi-k3.1-pro:standard", [], true), undefined);
  assert.equal(reasoningProfile("kimi-k3.1-pro:standard", ["high"], false), undefined);
});
