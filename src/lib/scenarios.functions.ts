import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const qty = z.number().finite().min(0).max(100000);
const deviceSchema = z.object({ deviceId: z.string().uuid() });
const saveSchema = deviceSchema.extend({
  name: z.string().trim().min(1).max(80),
  activities: z.object({ electricity: qty, car: qty, publicTransport: qty, waste: qty }),
});

type Row = { id: string; name: string; electricity: number; car: number; public_transport: number; waste: number; created_at: string };
const toScenario = (r: Row) => ({
  id: r.id, name: r.name, savedAt: r.created_at,
  activities: { electricity: Number(r.electricity), car: Number(r.car), publicTransport: Number(r.public_transport), waste: Number(r.waste) },
});

// No login: each browser holds a private random device key; rows are always scoped to it.
export const listScenarios = createServerFn({ method: "POST" })
  .inputValidator((i: unknown) => deviceSchema.parse(i))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data: rows, error } = await supabaseAdmin.from("saved_scenarios").select("id,name,electricity,car,public_transport,waste,created_at")
      .eq("device_id", data.deviceId).order("created_at", { ascending: false }).limit(50);
    if (error) throw new Error(error.message);
    return (rows as Row[]).map(toScenario);
  });

export const saveScenarioFn = createServerFn({ method: "POST" })
  .inputValidator((i: unknown) => saveSchema.parse(i))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const a = data.activities;
    const { data: row, error } = await supabaseAdmin.from("saved_scenarios").insert({
      device_id: data.deviceId, name: data.name, electricity: a.electricity, car: a.car, public_transport: a.publicTransport, waste: a.waste,
    }).select("id,name,electricity,car,public_transport,waste,created_at").single();
    if (error) throw new Error(error.message);
    return toScenario(row as Row);
  });

export const deleteScenarioFn = createServerFn({ method: "POST" })
  .inputValidator((i: unknown) => deviceSchema.extend({ id: z.string().uuid() }).parse(i))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("saved_scenarios").delete().eq("id", data.id).eq("device_id", data.deviceId);
    if (error) throw new Error(error.message);
    return { ok: true };
  });
