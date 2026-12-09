import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { deleteScenarioFn, listScenarios, saveScenarioFn } from "@/lib/scenarios.functions";
import type { Activities } from "@/lib/emissions";

const KEY = "cfc-device-id";
function useDeviceId() {
  const [id, setId] = useState<string | null>(null);
  useEffect(() => {
    let v = localStorage.getItem(KEY);
    if (!v) { v = crypto.randomUUID(); localStorage.setItem(KEY, v); }
    setId(v);
  }, []);
  return id;
}

export function useSavedScenarios() {
  const deviceId = useDeviceId();
  const qc = useQueryClient();
  const qk = ["saved-scenarios", deviceId];
  const list = useQuery({ queryKey: qk, enabled: !!deviceId, queryFn: () => listScenarios({ data: { deviceId: deviceId! } }) });
  const save = useMutation({
    mutationFn: (v: { name: string; activities: Activities }) => saveScenarioFn({ data: { deviceId: deviceId!, ...v } }),
    onSuccess: () => qc.invalidateQueries({ queryKey: qk }),
  });
  const remove = useMutation({
    mutationFn: (id: string) => deleteScenarioFn({ data: { deviceId: deviceId!, id } }),
    onSuccess: () => qc.invalidateQueries({ queryKey: qk }),
  });
  return { list, save, remove, ready: !!deviceId };
}
