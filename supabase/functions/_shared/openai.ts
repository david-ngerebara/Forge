// OpenAI Chat Completions client shared by Forge's Supabase Edge Functions.
const OPENAI_BASE_URL = "https://api.openai.com/v1";
const DEFAULT_MODEL = "gpt-4o";
const RETRYABLE = new Set([429, 500, 502, 503, 504]);

type CompletionOptions = { model?: string; signal?: AbortSignal };

export async function requestChatCompletion(
  requestBody: Record<string, unknown>,
  options: CompletionOptions = {},
): Promise<string> {
  const apiKey = Deno.env.get("LLM_API_KEY");
  if (!apiKey) throw new Error("Missing Supabase secret LLM_API_KEY.");

  const baseUrl = (Deno.env.get("LLM_BASE_URL") || OPENAI_BASE_URL).replace(/\/+$/, "");
  const preferredModel = options.model || Deno.env.get("LLM_MODEL") || DEFAULT_MODEL;
  const models = baseUrl === OPENAI_BASE_URL && preferredModel === DEFAULT_MODEL
    ? [DEFAULT_MODEL, "gpt-6-luna"]
    : [preferredModel];
  let lastError = "";

  for (const model of models) {
    for (let attempt = 0; attempt < 2; attempt++) {
      const res = await fetch(`${baseUrl}/chat/completions`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${apiKey}` },
        body: JSON.stringify({ ...requestBody, model }),
        signal: options.signal,
      });
      if (res.ok) {
        const data = await res.json();
        const content = data.choices?.[0]?.message?.content;
        if (typeof content !== "string" || !content.trim()) throw new Error("OpenAI returned an empty reply.");
        return content;
      }

      // Callers return this message to the app. Keep upstream response bodies private.
      await res.body?.cancel();
      lastError = `OpenAI request failed (${model}, HTTP ${res.status}).`;
      if (res.status === 404) break;
      if (!RETRYABLE.has(res.status)) throw new Error(lastError);
      if (attempt === 0) await new Promise((resolve) => setTimeout(resolve, 1000));
    }
  }
  throw new Error(lastError);
}

// OpenAI strict outputs require a closed object with all properties required at every level.
function toStrictSchema(schema: Record<string, any>) {
  function patch(node: any): any {
    if (node?.type === "object" && node.properties) {
      const properties: Record<string, any> = {};
      for (const key of Object.keys(node.properties)) properties[key] = patch(node.properties[key]);
      return { ...node, properties, required: Object.keys(properties), additionalProperties: false };
    }
    if (node?.type === "array" && node.items) return { ...node, items: patch(node.items) };
    return node;
  }
  return patch(schema);
}

// Models occasionally wrap JSON in ```json fences even when asked for pure JSON.
function parseJson(content: string) {
  const cleaned = content.trim().replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/, "");
  return JSON.parse(cleaned);
}

export async function invokeLLMStructured(prompt: string, schema: Record<string, unknown>, model?: string) {
  const content = await requestChatCompletion({
    messages: [{ role: "user", content: prompt }],
    response_format: {
      type: "json_schema",
      json_schema: { name: "structured_output", strict: true, schema: toStrictSchema(schema) },
    },
  }, { model });
  return parseJson(content);
}

export function invokeLLMText(prompt: string, model?: string) {
  return requestChatCompletion({ messages: [{ role: "user", content: prompt }] }, { model });
}

export const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};
