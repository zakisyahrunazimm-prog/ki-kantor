export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ reply: 'Method not allowed' });
  }

  const { message } = req.body;

  if (!message) {
    return res.status(400).json({ reply: 'Mohon masukkan pesan' });
  }

  try {
    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      return res.status(500).json({ reply: 'KI KANTOR belum ada API Key' });
    }

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          contents: [
            {
              parts: [
                {
                  text: `Kamu adalah KI KANTOR, karyawan AI yang ramah, sopan, dan membantu. Jawab pesan ini: ${message}`,
                },
              ],
            },
          ],
        }),
      }
    );

    const data = await response.json();

    const reply =
      data?.candidates?.[0]?.content?.parts?.[0]?.text ||
      'Mohon maaf, saya sedang tidak bisa menjawab.';

    return res.status(200).json({ reply });
  } catch (error) {
    return res.status(500).json({
      reply: 'Mohon maaf, saya sedang tidak bisa menjawab.',
    });
  }
}
