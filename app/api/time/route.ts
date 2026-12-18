// Returns the server's clock. Vercel's servers keep their clocks synced to
// network time, so this is a reliable reference that doesn't depend on the
// visitor's computer being set correctly.
export const dynamic = "force-dynamic";

export function GET() {
  return Response.json(
    { now: Date.now() },
    { headers: { "Cache-Control": "no-store" } },
  );
}
