import { o as supabase } from "./client-RYQNx68x.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/storage-Cf3p6dKE.js
/** Expiring link to a private file. Pass `downloadAs` to make the browser save it instead of opening it. */
async function signedUrl(bucket, path, downloadAs) {
	const { data } = await supabase.storage.from(bucket).createSignedUrl(path, 3600, downloadAs ? { download: downloadAs } : void 0);
	return data?.signedUrl ?? null;
}
/** Open (or download) a private file in a new tab through a fresh signed link. */
async function openFile(bucket, path, downloadAs) {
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
function fileToDataUrl(file) {
	return new Promise((resolve, reject) => {
		const r = new FileReader();
		r.onload = () => resolve(String(r.result));
		r.onerror = reject;
		r.readAsDataURL(file);
	});
}
async function uploadFile(bucket, userId, file) {
	const ext = file.name.split(".").pop() || "bin";
	const path = `${userId}/${crypto.randomUUID()}.${ext}`;
	const { error } = await supabase.storage.from(bucket).upload(path, file, { contentType: file.type });
	if (error) throw error;
	return path;
}
//#endregion
export { uploadFile as i, openFile as n, signedUrl as r, fileToDataUrl as t };
