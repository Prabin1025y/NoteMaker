import { withErrorHandling } from "@/lib/Error/error-handler";
import { UnauthorizedError } from "@/lib/Error/custom-errors";
import requireAuth from "@/lib/requireAuth";

function noteAiError(status: number, code: string, message: string) {
    return Response.json({ type: "error", code, message }, { status });
}

export const POST = withErrorHandling(
    async (request, { params }: { params: Promise<{ operation: string }> }) => {
        const { operation } = await params;
        if (operation !== "generate" && operation !== "regenerate-block") {
            return noteAiError(404, "NOT_FOUND", "Unknown Note AI operation.");
        }

        const user = await requireAuth().catch((error) => {
            if (error instanceof UnauthorizedError) return null;
            throw error;
        });
        if (!user?.id) {
            return noteAiError(401, "UNAUTHORIZED", "Sign in to use Note AI.");
        }

        const agentUrl = process.env.NOTE_AGENT_API_URL?.trim().replace(/\/+$/, "");
        const token = process.env.NOTE_AGENT_API_TOKEN?.trim();
        if (!agentUrl || !token) {
            return noteAiError(
                503,
                "SERVICE_UNAVAILABLE",
                "Note AI is not configured.",
            );
        }

        const headers = new Headers({
            Authorization: `Bearer ${token}`,
            "X-Note-User-Id": user.id,
        });
        const contentType = request.headers.get("content-type");
        if (contentType) headers.set("content-type", contentType);

        try {
            const options: RequestInit & { duplex: "half" } = {
                method: "POST",
                headers,
                body: request.body,
                duplex: "half",
                signal: request.signal,
                cache: "no-store",
                redirect: "error",
            };
            const upstream = await fetch(`${agentUrl}/${operation}`, options);
            const responseHeaders = new Headers({ "Cache-Control": "no-store" });
            for (const name of ["content-type", "retry-after"]) {
                const value = upstream.headers.get(name);
                if (value !== null) responseHeaders.set(name, value);
            }

            return new Response(upstream.body, {
                status: upstream.status,
                headers: responseHeaders,
            });
        } catch {
            if (request.signal.aborted) return new Response(null, { status: 499 });
            return noteAiError(
                502,
                "UPSTREAM_UNAVAILABLE",
                "Could not reach Note AI.",
            );
        }
    },
);
