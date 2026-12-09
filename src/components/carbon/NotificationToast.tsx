import { toast } from "sonner";
import { Toaster } from "@/components/ui/sonner";
export const notify = { success: (m: string) => toast.success(m), error: (m: string) => toast.error(m), info: (m: string) => toast(m) };
export function NotificationToast() { return <Toaster position="top-right" richColors />; }
