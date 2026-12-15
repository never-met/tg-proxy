export default async function handler(req, res) {
  const path = req.query.path || '';
  const host = 'api.' + 'telegram.' + 'org';
  const targetUrl = 'https://' + host + path;

  const response = await fetch(targetUrl, {
    method: req.method,
    headers: { 'Content-Type': 'application/json' },
    body: req.method !== 'GET' && req.method !== 'HEAD' ? JSON.stringify(req.body) : undefined
  });

  const data = await response.text();
  res.status(response.status).send(data);
}
