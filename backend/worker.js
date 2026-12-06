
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
        message: "Worker is deployed. Send a POST request to use NEXUS AI."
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
    if (!env.GROQ_API_KEY) {
      return json({ error: "GROQ API KEY is missing." }, 500);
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

      // Connect to Groq
      const groqResponse = await fetch(
        "https://api.groq.com/openai/v1/chat/completions",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${env.GROQ_API_KEY.trim()}`
          },
          body: JSON.stringify({
            model: "openai/gpt-oss-20b",
            messages: [
              { role: "user", content: message }
            ],
            stream: true,
            include_reasoning: false
          })
        }
      );

      // Handle Groq errors
      if (!groqResponse.ok) {
        const result = await groqResponse.json().catch(() => ({}));

        return json({
          error: "Groq API request failed.",
          details: result.error?.message || JSON.stringify(result),
          status: groqResponse.status
        }, groqResponse.status);
      }

      // Convert Groq stream into the format NEXUS already understands
      const groqReader = groqResponse.body.getReader();
      const decoder = new TextDecoder();
      const encoder = new TextEncoder();

      const transformedStream = new ReadableStream({
        async start(controller) {
          let buffer = "";

          try {
            while (true) {
              const { value, done } = await groqReader.read();
              buffer += decoder.decode(value || new Uint8Array(), {
                stream: !done
              });

              const lines = buffer.split("\n");
              buffer = lines.pop() || "";

              for (const line of lines) {
                const trimmed = line.trim();

                if (!trimmed.startsWith("data:")) continue;

                const payload = trimmed.slice(5).trim();

                if (payload === "[DONE]") continue;

                try {
                  const chunk = JSON.parse(payload);
                  const text = chunk.choices?.[0]?.delta?.content;

                  if (text) {
                    controller.enqueue(encoder.encode(
                      `data: ${JSON.stringify({
                        event_type: "step.delta",
                        delta: { type: "text", text }
                      })}\n\n`
                    ));
                  }
                } catch {
                  // Ignore incomplete or non-JSON stream events
                }
              }

              if (done) break;
            }

            controller.close();
          } catch (error) {
            controller.error(error);
          }
        }
      });

      return new Response(transformedStream, {
        status: 200,
        headers: {
          ...corsHeaders,
          "Content-Type": "text/event-stream",
          "Cache-Control": "no-cache",
          "X-Accel-Buffering": "no"
        }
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
