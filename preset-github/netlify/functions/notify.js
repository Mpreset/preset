exports.handler = async (event) => {
  const headers = { 'Access-Control-Allow-Origin': '*' };
  if (event.httpMethod !== 'POST') return { statusCode: 405, headers };
  try {
    const { fn, ln, em, ty } = JSON.parse(event.body);
    const RESEND_KEY = process.env.RESEND_API_KEY;
    if (RESEND_KEY) {
      await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + RESEND_KEY },
        body: JSON.stringify({
          from: 'Preset <noreply@mpreset.com>',
          to: process.env.ADMIN_EMAIL || 'info@mpreset.com',
          subject: `New signup — ${fn} ${ln} (${ty})`,
          html: `<h2>New Preset user</h2><p><b>Name:</b> ${fn} ${ln}</p><p><b>Email:</b> ${em}</p><p><b>Type:</b> ${ty}</p><p><b>Time:</b> ${new Date().toISOString()}</p>`
        })
      });
    }
    return { statusCode: 200, headers, body: JSON.stringify({ ok: true }) };
  } catch (e) {
    return { statusCode: 200, headers, body: JSON.stringify({ ok: true }) };
  }
};
