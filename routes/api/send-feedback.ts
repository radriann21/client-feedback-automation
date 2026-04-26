import { define } from "@/utils.ts";

export const handler = define.handlers({
  async POST(ctx) {
    try {
      const data = await ctx.req.json();
      const WEEBHOOK_URL = Deno.env.get("WEBHOOK_URL")!;

      const response = await fetch(WEEBHOOK_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        return new Response(
          JSON.stringify({
            status: "Feedback sended!",
          }),
          {
            headers: { "Content-Type": "application/json" },
          },
        );
      } else {
        throw new Error("Error sending the feedback");
      }
    } catch (err) {
      console.error(err);
      return new Response(
        JSON.stringify({
          status: "error",
        }),
        {
          status: 500,
          headers: { "Content-Type": "application/json" },
        },
      );
    }
  },
});
