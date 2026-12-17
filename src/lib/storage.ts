import { supabase } from "@/integrations/supabase/client";

export type Bucket = "flyers" | "certificates" | "proofs" | "hall-of-fame";

/** Expiring link to a private file. Pass `downloadAs` to make the browser save it instead of opening it. */
export async function signedUrl(bucket: Bucket, path: string, downloadAs?: string) {
  const { data } = await supabase.storage.from(bucket).createSignedUrl(path, 60 * 60, downloadAs ? { download: downloadAs } : undefined);
  return data?.signedUrl ?? null;
}

/** Open (or download) a private file in a new tab through a fresh signed link. */
export async function openFile(bucket: Bucket, path: string, downloadAs?: string) {
  const url = await signedUrl(bucket, path, downloadAs);
  if (!url) return false;
  const a = document.createElement("a");
  a.href = url;
  a.target = "_blank";
  a.rel = "noopener";
  if (downloadAs) a.download = downloadAs;
  document.body.appendChild(a);
  a.click();
  a.remove();
  return true;
}

export function fileToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const r = new FileReader();
    r.onload = () => resolve(String(r.result));
    r.onerror = reject;
    r.readAsDataURL(file);
  });
}

export async function uploadFile(bucket: Bucket, userId: string, file: File) {
  const ext = file.name.split(".").pop() || "bin";
  const path = `${userId}/${crypto.randomUUID()}.${ext}`;
  const { error } = await supabase.storage.from(bucket).upload(path, file, { contentType: file.type });
  if (error) throw error;
  return path;
}
