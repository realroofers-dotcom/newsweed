// functions/api/smoker.js - BUILT 2026-12-26 · smoker-1a
// "Smoker of the Month" applications (Mark: "So that people want to apply to be the smoker of the month"). PRIVATE: nothing is published from here.
//   POST { name, age(21+), email, phone, place, q1..q4, adult, okay, image(base64 jpeg), website(honeypot) }
//   GET ?admin=KEY            -> every application, newest first     GET ?admin=KEY&img=ID -> its picture
// The list also downloads at tips-admin.html (export type=smokers). Kept for good. KV EMAIL_LIST: smk:<id>, smkimg:<id>, smkgate:<ip>, smkday:<email>:<day>
const H = { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" };
function ok(o, s) { return new Response(JSON.stringify(o), { status: s || 200, headers: H }); }
function clean(s, n) { return String(s || "").replace(/[ \t]+/g, " ").replace(/\r/g, "").trim().slice(0, n); }
function bad(error) { return ok({ success: false, error }); }

export async function onRequestGet({ request, env }) {
  const url = new URL(request.url), key = url.searchParams.get("admin");
  if (!key || !env.TIP_ADMIN_KEY || key !== env.TIP_ADMIN_KEY) return ok({ error: "Not authorized." }, 401);
  const img = String(url.searchParams.get("img") || "").replace(/[^a-z0-9-]/gi, "");
  if (img) {
    const bytes = await env.EMAIL_LIST.get("smkimg:" + img, "arrayBuffer");
    return bytes ? new Response(bytes, { headers: { "Content-Type": "image/jpeg", "Cache-Control": "private, no-store" } }) : new Response("Not found", { status: 404 });
  }
  const out = []; let cursor;
  do { const p = await env.EMAIL_LIST.list({ prefix: "smk:", cursor }); for (const k of p.keys) { const r = await env.EMAIL_LIST.get(k.name, "json"); if (r) out.push(r); } cursor = p.list_complete ? null : p.cursor; } while (cursor);
  return ok({ applications: out.sort((a, b) => a.submitted < b.submitted ? 1 : -1) });
}

export async function onRequestPost({ request, env }) {
  const kv = env.EMAIL_LIST; if (!kv) return bad("Applications are not open right now.");
  let b = {}; try { b = await request.json(); } catch (e) {}
  if (b.website) return ok({ success: true });
  const r = { name: clean(b.name, 80), age: Math.floor(Number(b.age)) || 0, email: clean(b.email, 120).toLowerCase(), phone: clean(b.phone, 30), place: clean(b.place, 80), preference: clean(b.q1, 400), when: clean(b.q2, 400), started: clean(b.q3, 400), first: clean(b.q4, 1500) };
  if (r.name.length < 2) return bad("Please give your name.");
  if (b.adult !== true || r.age < 21 || r.age > 120) return bad("Smoker of the Month is for adults 21 and over.");
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(r.email)) return bad("A working email is required (kept private).");
  if (r.phone.replace(/\D/g, "").length < 7) return bad("A phone number is required (kept private).");
  if (!r.place) return bad("Please give your town and state.");
  if (!r.preference || !r.when || !r.started || !r.first) return bad("Please answer all four questions.");
  if (b.okay !== true) return bad("Please tick the box about your picture and name.");
  let bytes = null; try { bytes = Uint8Array.from(atob(String(b.image || "")), c => c.charCodeAt(0)); } catch (e) {}
  if (!bytes || bytes.length < 2000 || bytes[0] !== 0xFF || bytes[1] !== 0xD8) return bad("A picture of you is required.");
  if (bytes.length > 2500000) return bad("That picture is too large.");
  const ip = request.headers.get("CF-Connecting-IP") || "", day = "smkday:" + r.email + ":" + new Date().toISOString().slice(0, 10);
  if (ip && await kv.get("smkgate:" + ip)) return bad("Thank you. Please give it a minute before sending another.");
  if (await kv.get(day)) return bad("We already have your application from today. Thank you.");
  if (ip) await kv.put("smkgate:" + ip, "1", { expirationTtl: 60 });
  await kv.put(day, "1", { expirationTtl: 172800 });
  const id = Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 7);
  await kv.put("smkimg:" + id, bytes);
  await kv.put("smk:" + id, JSON.stringify({ id, ...r, status: "new", submitted: new Date().toISOString(), country: request.headers.get("CF-IPCountry") || "" }));
  return ok({ success: true });
}