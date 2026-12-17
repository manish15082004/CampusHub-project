import { createServerFn } from "@tanstack/react-start";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";

export const scanFlyer = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: { dataUrl: string }) => {
    if (!/^data:image\/(png|jpe?g|webp|gif);base64,/.test(input.dataUrl)) throw new Error("Please upload a PNG, JPG or WebP image");
    if (input.dataUrl.length > 8_000_000) throw new Error("Image is too large (max ~6MB)");
    return input;
  })
  .handler(async ({ data, context }) => {
    // Only people who may post events can spend AI credits (permissions come from the database, not the client).
    const [roles, heads] = await Promise.all([
      context.supabase.from("user_roles").select("role").eq("user_id", context.userId).eq("role", "faculty"),
      context.supabase.from("committee_heads").select("id").eq("user_id", context.userId).limit(1),
    ]);
    if (!(roles.data?.length || heads.data?.length)) throw new Error("Only faculty and committee heads can scan flyers");
    const { extractFlyer } = await import("./flyer-ai.server");
    try {
      return { ok: true as const, details: await extractFlyer(data.dataUrl, new Date().toISOString().slice(0, 10)) };
    } catch (e) {
      const status = (e as { statusCode?: number }).statusCode;
      if (status === 429) return { ok: false as const, error: "AI is busy right now. Please try again in a minute." };
      if (status === 402) return { ok: false as const, error: "AI credits have run out for this workspace." };
      console.error(e);
      return { ok: false as const, error: "Couldn't read this flyer. Please fill the details manually." };
    }
  });
