import assert from "node:assert/strict";
import { test } from "node:test";
import { actionFor, buildForm, describeEntity, findItems, groupOf, inScope, normalize, normalizeConfig, searchable, sortItems, TEXTS, textsFor } from "../dist/mc-entity-finder-card.js";
import { createHass } from "./fixture.js";

const hass = createHass();
const scope = (config) => {
  const normalized = normalizeConfig(config);
  return Object.keys(hass.states).filter((id) => inScope(describeEntity(hass, id), normalized)).sort();
};

test("empty settings search everything except technical entities", () => {
  const ids = scope({});
  assert.equal(ids.length, Object.keys(hass.states).length - 1);
  assert.ok(!ids.includes("switch.coffee_child_lock"));
  assert.ok(scope({ hide_technical: false }).includes("switch.coffee_child_lock"));
});

test("each kind of rule selects entities", () => {
  assert.deepEqual(scope({ include: { domains: ["cover"] } }), ["cover.bedroom_blind", "cover.garage"]);
  assert.deepEqual(scope({ include: { labels: ["cozy"] } }), ["light.lantern", "light.reading_lamp"]);
  assert.deepEqual(scope({ include: { labels: ["battery"] } }), ["sensor.bedroom_temperature"], "label of the device");
  assert.deepEqual(scope({ include: { areas: ["bedroom"] } }), ["cover.bedroom_blind", "sensor.bedroom_temperature"], "area of the device");
  assert.deepEqual(scope({ include: { floors: ["upper"] } }), ["cover.bedroom_blind", "sensor.bedroom_temperature"]);
  assert.deepEqual(scope({ include: { devices: ["climate_sensor"] } }), ["sensor.bedroom_temperature"]);
  assert.deepEqual(scope({ include: { integrations: ["hue"] } }), ["light.ceiling", "light.reading_lamp"]);
  assert.deepEqual(scope({ include: { device_classes: ["window"] } }), ["binary_sensor.kitchen_window"]);
  assert.deepEqual(scope({ include: { states: ["open", "locked"] } }), ["cover.bedroom_blind", "lock.front_door"]);
  assert.deepEqual(scope({ include: { patterns: ["light.*lamp"] } }), ["light.reading_lamp"]);
});

test("fields are combined with all or any", () => {
  const include = { domains: ["light"], areas: ["kitchen"] };
  assert.deepEqual(scope({ include }), ["light.kueche_spuele"]);
  assert.equal(scope({ include: { ...include, match: "any" } }).length, 6);
});

test("individual entities are added to the rules, or stand alone", () => {
  assert.deepEqual(scope({ include: { entities: ["lock.front_door"] } }), ["lock.front_door"]);
  assert.deepEqual(scope({ include: { domains: ["switch"], entities: ["switch.coffee_child_lock"] } }), ["switch.coffee_child_lock", "switch.coffee_machine"]);
});

test("exclusions win over everything", () => {
  assert.deepEqual(scope({ include: { domains: ["cover"], entities: ["cover.garage"] }, exclude: { device_classes: ["garage"] } }), ["cover.bedroom_blind"]);
  assert.deepEqual(scope({ include: { domains: ["light"] }, exclude: { patterns: ["lamp", "light.*spuele"], states: ["unavailable"] } }), ["light.ceiling"]);
});

test("hide_unavailable keeps scenes that were never used", () => {
  const ids = scope({ hide_unavailable: true });
  assert.ok(!ids.includes("light.lantern"));
  assert.ok(ids.includes("scene.movie_night"));
});

test("invalid settings are rejected with a clear message", () => {
  assert.throws(() => normalizeConfig({ filters: ["color"] }), /"color" is not valid for "filters"/);
  assert.throws(() => normalizeConfig({ include: ["light"] }), /"include"/);
  assert.throws(() => normalizeConfig({ max_results: 0 }), /max_results/);
  assert.deepEqual(normalizeConfig({ include: { domains: "light" } }).include.domains, ["light"]);
});

test("umlauts and accents do not matter", () => {
  for (const text of ["Küche", "KUECHE", "ku\u0308che"]) assert.equal(normalize(text), "kueche");
  for (const word of ["küche", "kueche", "kuche"]) assert.ok(searchable("Küche Spüle").includes(normalize(word)), word);
  assert.equal(normalize("Café_Lamp.1"), "cafe lamp 1");
});

test("search needs every word and counts per state", () => {
  const items = Object.keys(hass.states).map((id) => {
    const item = describeEntity(hass, id);
    return Object.assign(item, { group: groupOf(item.stateObj), search: normalize(`${item.name} ${id} ${item.area}`) });
  });
  const { results, counts } = findItems(items, "kitchen on", { state: "all" });
  assert.equal(results.length, 0);
  assert.deepEqual(counts, { all: 0, on: 0, off: 0, gone: 0 });
  const coffee = findItems(items, "COFFEE kitch", { state: "on" });
  assert.deepEqual(coffee.results.map((item) => item.id), ["switch.coffee_machine"]);
  assert.deepEqual(coffee.counts, { all: 2, on: 1, off: 1, gone: 0 });
  assert.equal(sortItems(items, "active")[0].group, "on");
  assert.equal(sortItems(items, "name")[0].id, "cover.bedroom_blind");
});

test("locks and garage doors have no one-tap action", () => {
  assert.equal(actionFor(hass.states["lock.front_door"]), null);
  assert.equal(actionFor(hass.states["cover.garage"]), null);
  assert.equal(actionFor(hass.states["sensor.bedroom_temperature"]), null);
  assert.equal(actionFor(hass.states["cover.bedroom_blind"]).label, "close");
  assert.equal(actionFor(hass.states["scene.movie_night"]).service, "turn_on");
});

test("ligatures and apostrophes do not matter", () => {
  assert.equal(normalize("Lampe de l’œuvre"), "lampe de l'oeuvre");
});

test("every field of the settings page has a label in every language", () => {
  for (const language of Object.keys(TEXTS)) {
    const form = buildForm(createHass(language));
    const check = (fields) => fields.forEach((field) => {
      assert.ok(field.title || form.computeLabel(field), `${language}: ${field.name}`);
      if (field.schema) check(field.schema);
    });
    check(form.schema);
  }
  assert.ok(buildForm(undefined).schema.length, "works without a running frontend");
});

test("every language has all texts with the same placeholders", () => {
  const flatten = (texts, path = "") => Object.entries(texts).flatMap(([key, value]) =>
    typeof value === "object" ? flatten(value, `${path}${key}.`) : [[path + key, value]]);
  const outline = (texts) => Object.fromEntries(flatten(texts).map(([key, text]) => [key, (text.match(/\{\w+\}/g) || []).sort()]));
  for (const [language, texts] of Object.entries(TEXTS)) {
    assert.equal(language, language.toLowerCase(), "language codes are lower case");
    assert.deepEqual(outline(texts), outline(TEXTS.en), language);
    for (const [key, text] of flatten(texts)) assert.ok(text.trim(), `${language}: ${key} is empty`);
  }
});

test("the language is chosen by its code, with English as fallback", () => {
  assert.equal(textsFor("de"), TEXTS.de);
  assert.equal(textsFor("fr-CA"), TEXTS.fr);
  assert.equal(textsFor("xx"), TEXTS.en);
  assert.equal(textsFor(undefined), TEXTS.en);
  assert.throws(() => normalizeConfig({ max_results: 0 }, TEXTS.fr), /nombre entier/);
});
