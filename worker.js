export default {
  async fetch(request, env, ctx) {
    return new Response('ok\n', { headers: { 'content-type': 'text/plain; charset=utf-8' } });
  }
};
