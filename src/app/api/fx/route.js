import { getSeries, PAIRS } from "@/lib/fx";

// GET /api/fx?pair=EURUSD&days=180
// Întoarce seria zilnică de prețuri pentru o pereche. Server-side, ca să nu
// expunem direct providerul în browser și să putem pune cache / schimba sursa.
export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const pair = searchParams.get("pair") || "EURUSD";
  const days = Math.min(Math.max(Number(searchParams.get("days")) || 180, 30), 365);

  try {
    const data = await getSeries(pair, days);
    return Response.json({ ok: true, pairs: PAIRS, ...data });
  } catch (err) {
    return Response.json({ ok: false, error: String(err.message || err) }, { status: 502 });
  }
}
