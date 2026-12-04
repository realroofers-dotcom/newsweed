// functions/api/stories.js — BUILT 2026-12-04 · stories-1a
// "Tell your story" (Mark 2026-12-04: "we need to attract people that have a story to tell").
// POST { name, email, phone?, place, headline, story, ok (true), website(honeypot) } -> stores the story, PRIVATE.
// Nothing is published from here: the editor reads each one (CSV: /api/export?type=stories, or tips-admin.html)
// and contacts the writer before anything runs. Kept for good (owning the data: never deleted).
//
// KV binding: EMAIL_LIST   keys: story:<ISO time>:<rand>, storygate:<ip> (60 s)

const JSON_HEADERS = { "Content-Type": "application/json" };
function ok(obj) { return new Response(JSON.stringify(obj), { status: 200, headers: JSON_HEADERS }); }
function clean(s, max) { return String(s || "").replace(/[ \t]+/g, " ").replace(/\r/g, "").trim().slice(0, max); }

export async function onRequestPost(context) {
  const { request, env } = context;
  try {
    const b = await request.json();
    if (clean(b.website, 50)) return ok({ success: true }); // honeypot
    const name = clean(b.name, 120), email = clean(b.email, 200).toLowerCase();
    const headline = clean(b.headline, 160), story = clean(b.story, 12000);
    if (name.length < 2) return ok({ success: false, error: "Please give your name." });
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return ok({ success: false, error: "Please give an email the editor can reach you at." });
    if (headline.length < 5) return ok({ success: false, error: "Give your story a one-line headline." });
    if (story.length < 80) return ok({ success: false, error: "Tell us a little more: a few sentences at least." });
    if (b.ok !== true) return ok({ success: false, error: "Please tick the box to say the story is true and yours to tell." });

    const ip = request.headers.get("CF-Connecting-IP") || "";
    if (ip) {
      if (await env.EMAIL_LIST.get("storygate:" + ip)) return ok({ success: false, error: "Thank you. Please give it a minute before sending another." });
      await env.EMAIL_LIST.put("storygate:" + ip, "1", { expirationTtl: 60 });
    }
    const now = new Date().toISOString();
    const rec = {
      name, email, phone: clean(b.phone, 40), place: clean(b.place, 120), headline, story,
      status: "new", submitted: now, country: request.headers.get("CF-IPCountry") || ""
    };
    await env.EMAIL_LIST.put("story:" + now + ":" + Math.random().toString(36).slice(2, 7), JSON.stringify(rec));
    return ok({ success: true });
  } catch (err) {
    return ok({ success: false, error: "Something went wrong. Please try again." });
  }
}
