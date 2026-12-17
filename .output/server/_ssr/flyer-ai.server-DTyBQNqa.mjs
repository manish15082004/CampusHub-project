import { rt as jsonSchema } from "../_libs/@ai-sdk/gateway+[...].mjs";
import { t as createOpenAI } from "../_libs/ai-sdk__openai+zod.mjs";
import { n as streamText, t as output_exports } from "../_libs/ai.mjs";
import processModule from "node:process";
//#region node_modules/.nitro/vite/services/ssr/assets/flyer-ai.server-DTyBQNqa.js
var RUN_ID_HEADER = "X-Lovable-AIG-Run-ID";
function createRunIdFetch() {
	let runId;
	return async (input, init) => {
		const headers = new Headers(init?.headers);
		if (runId && !headers.has(RUN_ID_HEADER)) headers.set(RUN_ID_HEADER, runId);
		const res = await fetch(input, {
			...init,
			headers
		});
		runId ??= res.headers.get(RUN_ID_HEADER)?.trim() || void 0;
		return res;
	};
}
var schema = jsonSchema({
	type: "object",
	additionalProperties: false,
	required: [
		"title",
		"description",
		"event_date",
		"start_time",
		"venue",
		"organizer"
	],
	properties: {
		title: { type: "string" },
		description: {
			type: "string",
			description: "One or two sentence summary"
		},
		event_date: {
			type: ["string", "null"],
			description: "YYYY-MM-DD, or null if not shown"
		},
		start_time: {
			type: "string",
			description: "e.g. 10:00 AM, empty if not shown"
		},
		venue: { type: "string" },
		organizer: {
			type: "string",
			description: "Club or committee hosting, empty if unknown"
		}
	}
});
async function extractFlyer(dataUrl, today) {
	const apiKey = processModule.env["LOVABLE_API_KEY"];
	if (!apiKey) throw new Error("AI is not configured");
	const provider = createOpenAI({
		baseURL: "https://ai.gateway.lovable.dev/v1",
		apiKey,
		headers: {
			"Lovable-API-Key": apiKey,
			"X-Lovable-AIG-SDK": "vercel-ai-sdk"
		},
		fetch: createRunIdFetch()
	});
	const text = await streamText({
		model: provider.responses("openai/gpt-6-astra"),
		instructions: "You read college event flyers and extract event details. Today is " + today + ". If a year is missing, pick the next upcoming date. Use empty strings for unknown text fields.",
		messages: [{
			role: "user",
			content: [{
				type: "text",
				text: "Extract the event details from this flyer."
			}, {
				type: "image",
				image: new URL(dataUrl)
			}]
		}],
		output: output_exports.object({ schema }),
		providerOptions: { openai: {
			forceReasoning: true,
			reasoningEffort: "low",
			reasoningSummary: "auto",
			store: false,
			include: ["reasoning.encrypted_content"]
		} }
	}).text;
	return JSON.parse(text);
}
//#endregion
export { extractFlyer };
