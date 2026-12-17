import { r as __toESM } from "../_runtime.mjs";
import { o as supabase } from "./client-RYQNx68x.mjs";
import { h as require_react } from "../_libs/@radix-ui/react-checkbox+[...].mjs";
import { t as useQuery } from "../_libs/tanstack__react-query.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/auth-7oGjulT7.js
var import_react = /* @__PURE__ */ __toESM(require_react());
function useAuth() {
	const [user, setUser] = (0, import_react.useState)(null);
	const [ready, setReady] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		const { data } = supabase.auth.onAuthStateChange((_e, session) => {
			setUser(session?.user ?? null);
			setReady(true);
		});
		supabase.auth.getSession().then(({ data: { session } }) => {
			setUser(session?.user ?? null);
			setReady(true);
		});
		return () => data.subscription.unsubscribe();
	}, []);
	const roleQuery = useQuery({
		queryKey: ["my-role", user?.id],
		enabled: !!user,
		queryFn: async () => {
			const { data } = await supabase.from("user_roles").select("role").eq("user_id", user.id);
			return (data ?? []).map((r) => r.role);
		}
	});
	return {
		user,
		ready,
		isFaculty: (roleQuery.data ?? []).includes("faculty"),
		rolesLoaded: !user || roleQuery.isSuccess
	};
}
//#endregion
export { useAuth as t };
