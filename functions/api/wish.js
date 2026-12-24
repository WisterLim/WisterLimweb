
export async function onRequestPost(context) {
  const { request, env } = context;

  const respond = (data, status = 200) =>
    new Response(JSON.stringify(data), {
      status,
      headers: {
        'Content-Type': 'application/json',
        'Cache-Control': 'no-store'
      }
    });

  try {
    const origin = request.headers.get('Origin');

    if (origin !== new URL(request.url).origin) {
      return respond({ success: false }, 403);
    }

    if (!env.WISH_API_URL || !env.WISH_API_SECRET) {
      return respond({ success: false }, 503);
    }

    const raw = await request.text();

    if (new TextEncoder().encode(raw).length > 8192) {
      return respond({ success: false }, 413);
    }

    const data = JSON.parse(raw);

    if (!data || typeof data !== 'object' ||
        Array.isArray(data)) {
      return respond({ success: false }, 400);
    }

    if (data.website) {
      return respond({ success: false }, 400);
    }

    if (!['wish', 'lead'].includes(data.action)) {
      return respond({ success: false }, 400);
    }

    if (!/^[a-zA-Z0-9_-]{20,100}$/.test(
      String(data.wishId || '')
    )) {
      return respond({ success: false }, 400);
    }

    const payload = {
      action: data.action,
      wishId: data.wishId,
      wish: data.wish,
      language: data.language,
      name: data.name,
      email: data.email,
      whatsapp: data.whatsapp,
      consent: data.consent === true,
      secret: env.WISH_API_SECRET
    };

    const response = await fetch(env.WISH_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(payload),
      redirect: 'follow'
    });

    if (!response.ok) {
      return respond({ success: false }, 502);
    }

    const result = await response.json();

    if (result.success !== true) {
      return respond({ success: false }, 400);
    }

    return respond({
      success: true,
      wishId: result.wishId
    });

  } catch (error) {
    return respond({
      success: false,
      error: 'Unable to process submission'
    }, 500);
  }
}
