import { AppError } from "@/lib/server/config";
import { id, jsonBody, key, respond } from "@/lib/server/http";
import { sessions } from "@/lib/server/sessions";
export const runtime = "nodejs";
export const maxDuration = 60;
export async function POST(request: Request, context: { params: Promise<{ eventId: string }> }) {
  return respond(request, async () => {
    const eventId = id((await context.params).eventId);
    const body = request.body ? await jsonBody(request) : {};
    if (body.agentId === undefined) return sessions().query(eventId, key(request));
    if (typeof body.agentId !== "string" || !/^[A-Za-z0-9_-]{1,128}$/.test(body.agentId)) {
      throw new AppError(400, "INVALID_AGENT_ID", "請輸入有效的 Agent ID。");
    }
    return { session: await sessions().recover(eventId, key(request), body.agentId) };
  });
}
