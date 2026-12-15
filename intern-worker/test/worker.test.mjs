import { test } from "node:test";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import worker from "../src/worker.js";

const sample = JSON.parse(readFileSync(new URL("../beispiel/klinik-beispiel.json", import.meta.url)));
const CODE = "ABCD-EFGH-JKLM";
const other = JSON.parse(readFileSync(new URL("../beispiel/spital-beispiel.json", import.meta.url)));
const sha = (t) => createHash("sha256").update(t).digest("hex");

function makeEnv() {
  const store = new Map([
    [`inst:${sha("ABCDEFGHJKLM")}`, JSON.stringify({ id: sample.id, name: sample.name })],
    [`nuggets:${sample.id}`, JSON.stringify(sample.nuggets)],
    [`inst:${sha("WXYZWXYZWXYZ")}`, JSON.stringify({ id: other.id, name: other.name, profil: other.profil })],
    [`nuggets:${other.id}`, JSON.stringify(other.nuggets)],
  ]);
  return {
    SESSION_KEY: "test-key-0123456789-0123456789-abcdef",
    ALLOWED_ORIGIN: "https://www.pflegepedia.ch",
    CONTENT: {
      async get(k, t) { const v = store.get(k); return v == null ? null : t === "json" ? JSON.parse(v) : v; },
      async put(k, v) { store.set(k, v); },
    },
  };
}
const req = (path, opts = {}) => new Request("https://intern.pflegepedia.ch" + path, opts);
const login = (env, code, ip = "1.2.3.4") =>
  worker.fetch(req("/api/login", { method: "POST", body: JSON.stringify({ code }), headers: { "CF-Connecting-IP": ip } }), env);

test("ohne Sitzung keine Nuggets", async () => {
  const r = await worker.fetch(req("/api/nuggets"), makeEnv());
  assert.equal(r.status, 401);
});

test("falscher Code wird abgelehnt", async () => {
  const r = await login(makeEnv(), "FALSCH-CODE-1234");
  assert.equal(r.status, 401);
  assert.equal(r.headers.get("Set-Cookie"), null);
});

test("gültiger Code (auch klein geschrieben) liefert Übersicht und Inhalt", async () => {
  const env = makeEnv();
  const r = await login(env, "abcd efgh jklm");
  assert.equal(r.status, 200);
  const cookie = r.headers.get("Set-Cookie").split(";")[0];
  assert.match(r.headers.get("Set-Cookie"), /HttpOnly; Secure/);
  const list = await (await worker.fetch(req("/api/nuggets", { headers: { Cookie: cookie } }), env)).json();
  assert.equal(list.length, 4);
  assert.equal(list[0].theory, undefined, "Übersicht ohne Inhalt");
  assert.equal(list[0].id, "sturzprotokoll");
  const six = list.find((n) => n.id === "6r-regel");
  assert.equal(six.deep.level, "FaGe");
  assert.equal(six.deep.steps, undefined, "Vertiefung erst im Detail");
  const one = await (await worker.fetch(req("/api/nuggets?slug=sturzprotokoll", { headers: { Cookie: cookie } }), env)).json();
  assert.ok(one.theory.length > 0 && one.quiz.AGS.length === 5);
});

test("manipulierte Sitzung wird abgelehnt", async () => {
  const env = makeEnv();
  const r = await login(env, CODE);
  const [, value] = r.headers.get("Set-Cookie").split(";")[0].split("=");
  const [, exp, sig] = value.split(".");
  const fake = `pp_intern=andere-klinik.${exp}.${sig}`;
  const r2 = await worker.fetch(req("/api/nuggets", { headers: { Cookie: fake } }), env);
  assert.equal(r2.status, 401);
});

test("nach 5 Fehlversuchen gesperrt, auch mit richtigem Code", async () => {
  const env = makeEnv();
  for (let i = 0; i < 5; i++) await login(env, "FALSCH-CODE-" + i);
  const r = await login(env, CODE);
  assert.equal(r.status, 429);
  const other = await login(env, CODE, "9.9.9.9");
  assert.equal(other.status, 200, "andere IP nicht betroffen");
});

test("Sitzung funktioniert auch per Authorization-Header (für die Hauptseite)", async () => {
  const env = makeEnv();
  const { token } = await (await login(env, CODE)).json();
  const r = await worker.fetch(req("/api/nuggets", { headers: { Authorization: "Bearer " + token } }), env);
  assert.equal(r.status, 200);
  const bad = await worker.fetch(req("/api/nuggets", { headers: { Authorization: "Bearer x.1.y" } }), env);
  assert.equal(bad.status, 401);
});

test("jede Institution sieht nur ihre eigenen Nuggets und bekommt ihr Profil", async () => {
  const env = makeEnv();
  const r = await login(env, "WXYZ-WXYZ-WXYZ");
  const body = await r.json();
  assert.equal(body.profil.mail, other.profil.mail);
  const list = await (await worker.fetch(req("/api/nuggets", { headers: { Authorization: "Bearer " + body.token } }), env)).json();
  assert.deepEqual(list.map((n) => n.id).sort(), other.nuggets.map((n) => n.id).sort());
  const foreign = await worker.fetch(req("/api/nuggets?slug=sturzprotokoll", { headers: { Authorization: "Bearer " + body.token } }), env);
  assert.equal(foreign.status, 404, "Nugget einer anderen Institution nicht abrufbar");
});
