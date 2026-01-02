export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    
    // Serve index.html for all routes
    const html = await fetch(new URL('/index.html', url.origin));
    
    return new Response(html.body, {
      headers: {
        'Content-Type': 'text/html;charset=UTF-8',
        'Cache-Control': 'public, max-age=3600',
      },
    });
  },
};
