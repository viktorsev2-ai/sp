export default async function handler(req, res) {
  try {
    const r = await fetch(
      "https://www.mexc.com/open/api/v2/market/ticker"
    );

    if (!r.ok) {
      return res.status(r.status).json({ error: "MEXC spot error" });
    }

    const data = await r.json();
    res.setHeader("Cache-Control", "no-cache");
    res.status(200).json(data);

  } catch (e) {
    res.status(500).json({ error: e.message });
  }
}
