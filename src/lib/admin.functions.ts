import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";

const ModerateInput = z.object({
  id: z.string().uuid(),
  status: z.enum(["approved", "rejected"]),
});

/**
 * Server-side admin moderation. Verifies the caller is an admin via
 * has_role() before applying the status change. This is the authoritative
 * gate — the client-side useEffect redirect in /admin is UX only.
 */
export const moderateScamReport = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((data) => ModerateInput.parse(data))
  .handler(async ({ data, context }) => {
    const { data: isAdmin, error: roleError } = await context.supabase.rpc("has_role", {
      _user_id: context.userId,
      _role: "admin",
    });
    if (roleError) throw new Error(roleError.message);
    if (!isAdmin) throw new Error("Forbidden: admin role required");

    const { error } = await context.supabase
      .from("scam_reports")
      .update({ status: data.status })
      .eq("id", data.id);
    if (error) throw new Error(error.message);

    return { ok: true };
  });
