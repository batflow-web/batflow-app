export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  const path = req.query.path || '';
  if (!path) return res.status(400).json({ error: 'Missing path' });

  const token = '9x6b5ufZHJM1Thvofa16LshwWL40Zp7fIzlck0LWW8HugFkS8PSC8RRzwqPI';
  const sep = path.includes('?') ? '&' : '?';
  const target = 'https://cricket.sportmonks.com/api/v2.0' + path + sep + 'api_token=' + token;

  try {
    const r = await fetch(target);
    const data = await r.json();
    return res.status(r.status).json(data);
  } catch (e) {
    return res.status(500).json({ data: [], message: e.message });
  }
}
