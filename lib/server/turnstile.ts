import { env } from "cloudflare:workers";

type Action = "consulta" | "arrepentimiento" | "baja";
type Verdict = { success?: boolean; hostname?: string; action?: string };

export async function verifyTurnstile(request: Request, token: unknown, action: Action) {
  const rejected = () => Response.json({ error: "Repetí la verificación de seguridad e intentá de nuevo." }, { status: 403 });
  const unavailable = () => Response.json({ error: "No pudimos verificar el envío. Intentá de nuevo en un momento." }, { status: 503 });
  if (typeof token !== "string" || !token.trim() || token.length > 2048) return rejected();
  const secret = (env as Cloudflare.Env & { TURNSTILE_SECRET_KEY?: string }).TURNSTILE_SECRET_KEY;
  if (!secret) return unavailable();
  try {
    const response = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST", redirect: "error", signal: AbortSignal.timeout(6500),
      body: new URLSearchParams({ secret, response: token }),
    });
    if (!response.ok) return unavailable();
    const verdict = await response.json() as Verdict;
    if (verdict.success !== true || verdict.action !== action ||
        verdict.hostname !== new URL(request.url).hostname) return rejected();
    return null;
  } catch {
    return unavailable();
  }
}
