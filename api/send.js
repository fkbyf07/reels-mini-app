export const config = { api: { bodyParser: false } };

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end();
  const botToken = '9265458258:AAHUZzA7RToC3tbGFar6a1hpb7E12F92kIE';
  
  const chunks = [];
  for await (const chunk of req) chunks.push(chunk);
  const buffer = Buffer.concat(chunks);

  const tgRes = await fetch('https://telegram.org' + botToken + '/sendDocument', {
    method: 'POST',
    headers: { 'Content-Type': req.headers['content-type'] },
    body: buffer
  });
  
  const text = await tgRes.text();
  res.status(tgRes.status).send(text);
}
