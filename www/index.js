export default { fetch(request) { const u = new URL(request.url); u.protocol = "https:"; u.hostname = "duostrick.com"; u.port = ""; return Response.redirect(u.href, 301); } };
