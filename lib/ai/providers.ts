/**
 * AI provider factory for cover letter generation.
 * Supports OpenAI, Anthropic, Google and Chat Completions-compatible providers.
 * API keys are passed per-request — never stored server-side.
 */

import { createOpenAI } from "@ai-sdk/openai";
import { createAnthropic } from "@ai-sdk/anthropic";
import { createGoogle } from "@ai-sdk/google";

import type { AIProviderConfig } from "./providerCatalog";
export * from "./providerCatalog";

export function createAIModel(config: AIProviderConfig) {
  switch (config.provider) {
    case "openai": {
      const openai = createOpenAI({ apiKey: config.apiKey });
      return openai(config.model);
    }
    case "anthropic": {
      const anthropic = createAnthropic({ apiKey: config.apiKey });
      return anthropic(config.model);
    }
    case "google": {
      const google = createGoogle({ apiKey: config.apiKey });
      return google(config.model);
    }
    case "ollama": {
      const ollama = createOpenAI({
        baseURL: config.baseURL || "http://localhost:11434/v1",
        apiKey: config.apiKey || "ollama",
      });
      return ollama.chat(config.model);
    }
    case "perplexity": {
      const perplexity = createOpenAI({
        baseURL: "https://api.perplexity.ai",
        apiKey: config.apiKey,
        name: "perplexity",
      });
      return perplexity.chat(config.model);
    }
    case "kimi": {
      const kimi = createOpenAI({
        baseURL: "https://api.moonshot.cn/v1",
        apiKey: config.apiKey,
        name: "kimi",
      });
      return kimi.chat(config.model);
    }
    default:
      throw new Error(`Unknown AI provider: ${config.provider}`);
  }
}
