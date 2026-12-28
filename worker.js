export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/") {
      return new Response("High Flyer Bot is running!");
    }

    if (url.pathname === "/analyze") {
      return Response.json({
        status: "ready",
        message: "أرسل النتائج لتحليلها",
        signal: "راقب",
        warning: "لا توجد ضمانات للتنبؤ"
      });
    }

    return new Response("Not Found", { status: 404 });
  }
};
