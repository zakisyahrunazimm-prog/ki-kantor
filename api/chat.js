export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ reply: 'Method not allowed' });
  }

  const { message } = req.body;

  if (!message) {
    return res.status(400).json({ reply: 'Mohon maaf, saya tidak mendengar pesannya.' });
  }

  try {
    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      return res.status(500).json({ reply: 'KI KANTOR belum terhubung ke AI.' });
    }

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${apiKey}`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          contents: [
            {
              parts: [
                {
                  text: `Kamu adalah KI KANTOR, karyawan AI kantor yang sopan, tenang, ramah, dan profesional. Jawab singkat dalam bahasa Indonesia. Pesan tamu: ${message}`
                }
              ]
            }
          ]
        })
      }
    );

    const data = await response.json();
    const reply =
      data?.candidates?.[0]?.content?.parts?.[0]?.text ||
      'Mohon maaf, saya sedang tidak bisa menjawab.';

    return res.status(200).json({ reply });
  } catch (error) {
    return res.status(500).json({ reply: 'Mohon maaf, saya sedang gangguan.' });
  }
}
