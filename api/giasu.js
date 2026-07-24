// Serverless function làm trung gian gọi API Claude.
// API key được giữ ở biến môi trường trên máy chủ Vercel, KHÔNG lộ ra trình duyệt.

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: { message: "Chỉ hỗ trợ phương thức POST" } });
  }

  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    return res.status(500).json({
      error: {
        message:
          "Chưa cấu hình ANTHROPIC_API_KEY. Vào Vercel > Settings > Environment Variables để thêm khóa API, sau đó deploy lại.",
      },
    });
  }

  try {
    const r = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": apiKey,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify(req.body),
    });

    const data = await r.json();
    return res.status(r.status).json(data);
  } catch (e) {
    return res.status(500).json({
      error: { message: "Lỗi kết nối tới máy chủ AI: " + (e?.message || String(e)) },
    });
  }
}
