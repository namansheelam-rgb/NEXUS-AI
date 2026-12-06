
const ALLOWED_ORIGIN = "https://namansheelam-rgb.github.io";

export default {
  async fetch(request, env) {
    const origin = request.headers.get("Origin");

    const corsHeaders = {
      "Access-Control-Allow-Origin": ALLOWED_ORIGIN,
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
      "Content-Type": "application/json"
    };

    const json = (data, status = 200) =>
      new Response(JSON.stringify(data), {
        status,
        headers: corsHeaders
      });

    // Allow a simple health check from a browser or Cloudflare tester
    if (request.method === "GET") {
      return json({
        status: "online",
        service: "NEXUS AI backend",
        message: "Worker is deployed. Send a POST request to use Gemini."
      });
    }

    // Handle browser preflight requests
    if (request.method === "OPTIONS") {
      if (origin !== ALLOWED_ORIGIN) {
        return new Response(null, { status: 403 });
      }

      return new Response(null, {
        status: 204,
        headers: corsHeaders
      });
    }

    // Restrict API access to NEXUS AI
    if (origin !== ALLOWED_ORIGIN) {
      return json({ error: "Origin not allowed." }, 403);
    }

    if (request.method !== "POST") {
      return json({ error: "POST method required." }, 405);
    }

    // Check Cloudflare secret
    if (!env.GEMINI_API_KEY) {
      return json({ error: "Gemini API key is missing." }, 500);
    }

    try {
      const body = await request.json();
      const message = body.message;

      // Validate user input
      if (
        typeof message !== "string" ||
        !message.trim() ||
        message.length > 10000
      ) {
        return json({ error: "Invalid message." }, 400);
      }

      // Connect to Gemini
      const geminiResponse = await fetch(
        "https://generativelanguage.googleapis.com/v1beta/interactions",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "x-goog-api-key": env.GEMINI_API_KEY.trim().replace(/\s/g, "")
          },
          body: JSON.stringify({
            model: "gemini-3.8-flash",
            input: message,
            store: false
          })
        }
      );

      const result = await geminiResponse.json();

      // Handle Gemini errors
if (!geminiResponse.ok) {
  console.error("Gemini API error:", result);

  return json({
    error: "Gemini API request failed.",
    details: JSON.stringify(result),
    status: geminiResponse.status
  }, geminiResponse.status);
}
      // Extract Gemini's text response
      const reply = (result.steps || [])
        .filter(step => step.type === "model_output")
        .flatMap(step => step.content || [])
        .filter(item => item.type === "text")
        .map(item => item.text)
        .join("\n");

      return json({
        reply: reply || "Gemini returned no text response."
      });

    } catch (error) {
      console.error("Worker error:", error);

      return json({
        error: "Request processing failed.",
        details: error.message
      }, 500);
    }
  }
};
