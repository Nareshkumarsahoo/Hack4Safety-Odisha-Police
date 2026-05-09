// pages/api/witnesses/index.js
export default function handler(req, res) {
  if (req.method === 'GET') {
    res.status(200).json({
      success: true,
      data: []
    });
  } else if (req.method === 'POST') {
    res.status(201).json({
      success: true,
      data: { ...req.body, _id: Date.now().toString() }
    });
  } else {
    res.status(405).json({ success: false, message: 'Method not allowed' });
  }
}