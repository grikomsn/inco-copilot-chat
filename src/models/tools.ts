/** Routes with structured function calls verified against the live API, 2026-11-06 and 2026-12-16. */
const VERIFIED_TOOL_MODELS = new Set([
  "deepseek-v4.1-flash", "deepseek-v4.1-flash:fast", "kimi-k3.1-pro:fast", "kimi-k3.1-pro:standard",
  "glm-5.3-flash", "glm-5.3-flash:fast",
  "minimax-m3.1-flash", "minimax-m3.1-flash:fast",
]);

export function modelToolCalling(id: string, advertised: unknown): boolean {
  return typeof advertised === "boolean" ? advertised : VERIFIED_TOOL_MODELS.has(id);
}

export function requiresNonThinkingTools(id: string): boolean {
  return id === "deepseek-v4.1-flash";
}
