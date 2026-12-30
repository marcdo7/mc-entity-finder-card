/**
 * MC Entity Finder Card for Home Assistant
 * Search, filter and control entities. You decide which entities are searchable.
 *
 * Copyright 2026 marcdo7
 * SPDX-License-Identifier: Apache-2.0
 */

export const VERSION = "1.0.0";
const CARD_TYPE = "mc-entity-finder-card";

/* ---------------------------------------------------------------- texts -- */

/**
 * One block per language. To add a language, copy the "en" block, use the language code as its key
 * (like "nl", or "pt-br" for a regional variant) and translate the values. Keep the {placeholders}.
 * `npm test` reports anything that is missing.
 */
export const TEXTS = {
  en: {
    description: "Search, filter and control entities. Choose what is searchable by label, type, area, device and state.",
    placeholder: "Search by {fields}",
    placeholder_any: "Search",
    fields: { name: "name", entity_id: "entity ID", area: "area", floor: "floor", device: "device", label: "label", domain: "type", state: "state" },
    all: "All", on: "On", off: "Off", active: "Active", inactive: "Inactive", gone: "Unavailable",
    any_domain: "All types", any_area: "All areas", any_label: "All labels",
    none: "Nothing found.",
    empty_scope: "No entity matches the settings of this card.",
    waiting: "{count} entities, type at least {min} characters",
    more: "Show {count} more",
    scope: "{count} of {total} entities are searchable",
    open: "Open", close: "Close", run: "Run", press: "Press", activate: "Activate",
    toggle: "Toggle {name}", action: "{action}: {name}", details: "Show details for {name}",
    filter_group: "Filter by state",
    form: {
      title: "Title", placeholder: "Placeholder",
      include: "What can be searched", exclude: "What is never shown", search: "Search behavior", display: "Appearance",
      match: "An entity has to match", domains: "Entity types", labels: "Labels", areas: "Areas", floors: "Floors",
      devices: "Devices", integrations: "Integrations", device_classes: "Device classes", states: "States",
      entities: "Individual entities", patterns: "Text in the entity ID",
      hide_technical: "Hide configuration, diagnostic and hidden entities", hide_unavailable: "Hide unavailable entities",
      search_in: "Search in", min_chars: "Show results after this many characters", filters: "Quick filters",
      max_results: "Results shown at once", sort: "Sort by", compact: "Compact list", show_actions: "Show control buttons", show_entity_id: "Show entity ID",
    },
    help: {
      include: "Leave everything empty to search all entities.",
      match: "Several values in one field always mean: one of them is enough.",
      labels: "Also applies to entities whose device or area has the label.",
      states: "For example on, open or playing. The entity is searchable only while it has this state.",
      entities_include: "Always searchable, even if the other fields do not match.",
      patterns: "For example _child_lock. Use * as a wildcard, like switch.*_led.",
      min_chars: "0 shows the list right away.",
    },
    options: {
      all: "All filled fields", any: "At least one filled field",
      state: "State", domain: "Type", area: "Area", label: "Label", name: "Name", active: "Active first", recent: "Last changed",
    },
    errors: {
      config: "Invalid configuration",
      count: '"{key}" must be a whole number of at least {min}',
      choice: '"{value}" is not valid for "{key}". Use: {allowed}',
      scope: '"{key}" must contain fields like "domains" or "labels"',
    },
  },
  de: {
    description: "Entitäten suchen, filtern und steuern. Einstellbar nach Label, Typ, Bereich, Gerät und Status.",
    placeholder: "Suchen nach {fields}",
    placeholder_any: "Suchen",
    fields: { name: "Name", entity_id: "Entitäts-ID", area: "Bereich", floor: "Etage", device: "Gerät", label: "Label", domain: "Typ", state: "Status" },
    all: "Alle", on: "An", off: "Aus", active: "Aktiv", inactive: "Inaktiv", gone: "Nicht verfügbar",
    any_domain: "Alle Typen", any_area: "Alle Bereiche", any_label: "Alle Labels",
    none: "Nichts gefunden.",
    empty_scope: "Keine Entität passt zu den Einstellungen dieser Karte.",
    waiting: "{count} Entitäten, mindestens {min} Zeichen eingeben",
    more: "{count} weitere anzeigen",
    scope: "{count} von {total} Entitäten sind durchsuchbar",
    open: "Öffnen", close: "Schließen", run: "Ausführen", press: "Drücken", activate: "Aktivieren",
    toggle: "{name} umschalten", action: "{action}: {name}", details: "Details zu {name} anzeigen",
    filter_group: "Nach Status filtern",
    form: {
      title: "Titel", placeholder: "Platzhalter",
      include: "Was durchsucht werden kann", exclude: "Was nie angezeigt wird", search: "Suchverhalten", display: "Darstellung",
      match: "Eine Entität muss passen zu", domains: "Entitätstypen", labels: "Labels", areas: "Bereiche", floors: "Etagen",
      devices: "Geräte", integrations: "Integrationen", device_classes: "Geräteklassen", states: "Status",
      entities: "Einzelne Entitäten", patterns: "Text in der Entitäts-ID",
      hide_technical: "Konfigurations-, Diagnose- und versteckte Entitäten ausblenden", hide_unavailable: "Nicht verfügbare Entitäten ausblenden",
      search_in: "Suchen in", min_chars: "Treffer ab so vielen Zeichen anzeigen", filters: "Schnellfilter",
      max_results: "Gleichzeitig angezeigte Treffer", sort: "Sortieren nach", compact: "Kompakte Liste", show_actions: "Schaltflächen zum Steuern anzeigen", show_entity_id: "Entitäts-ID anzeigen",
    },
    help: {
      include: "Alles leer lassen, um alle Entitäten zu durchsuchen.",
      match: "Mehrere Werte in einem Feld bedeuten immer: Einer davon genügt.",
      labels: "Gilt auch für Entitäten, deren Gerät oder Bereich das Label hat.",
      states: "Zum Beispiel on, open oder playing. Die Entität ist nur durchsuchbar, solange sie diesen Status hat.",
      entities_include: "Immer durchsuchbar, auch wenn die anderen Felder nicht passen.",
      patterns: "Zum Beispiel _child_lock. * steht für beliebigen Text, etwa switch.*_led.",
      min_chars: "Bei 0 erscheint die Liste sofort.",
    },
    options: {
      all: "Allen ausgefüllten Feldern", any: "Mindestens einem ausgefüllten Feld",
      state: "Status", domain: "Typ", area: "Bereich", label: "Label", name: "Name", active: "Aktive zuerst", recent: "Letzter Änderung",
    },
    errors: {
      config: "Ungültige Konfiguration",
      count: "„{key}“ muss eine ganze Zahl ab {min} sein",
      choice: "„{value}“ ist für „{key}“ nicht gültig. Möglich sind: {allowed}",
      scope: "„{key}“ muss Felder wie „domains“ oder „labels“ enthalten",
    },
  },
  fr: {
    description: "Rechercher, filtrer et contrôler des entités. Choisissez ce qui est accessible par étiquette, type, pièce, appareil et état.",
    placeholder: "Rechercher par {fields}",
    placeholder_any: "Rechercher",
    fields: { name: "nom", entity_id: "ID d'entité", area: "pièce", floor: "étage", device: "appareil", label: "étiquette", domain: "type", state: "état" },
    all: "Toutes", on: "Activé", off: "Désactivé", active: "Actives", inactive: "Inactives", gone: "Indisponibles",
    any_domain: "Tous les types", any_area: "Toutes les pièces", any_label: "Toutes les étiquettes",
    none: "Aucun résultat.",
    empty_scope: "Aucune entité ne correspond aux paramètres de cette carte.",
    waiting: "{count} entités, nombre minimal de caractères à saisir\u00a0: {min}",
    more: "Afficher {count} de plus",
    scope: "Entités accessibles à la recherche\u00a0: {count} sur {total}",
    open: "Ouvrir", close: "Fermer", run: "Exécuter", press: "Appuyer", activate: "Activer",
    toggle: "Basculer {name}", action: "{action}\u00a0: {name}", details: "Afficher les détails de {name}",
    filter_group: "Filtrer par état",
    form: {
      title: "Titre", placeholder: "Texte indicatif",
      include: "Ce qui peut être recherché", exclude: "Ce qui n'est jamais affiché", search: "Comportement de la recherche", display: "Apparence",
      match: "Une entité doit correspondre à", domains: "Types d'entité", labels: "Étiquettes", areas: "Pièces", floors: "Étages",
      devices: "Appareils", integrations: "Intégrations", device_classes: "Classes d'appareil", states: "États",
      entities: "Entités individuelles", patterns: "Texte dans l'ID d'entité",
      hide_technical: "Masquer les entités de configuration, de diagnostic et masquées", hide_unavailable: "Masquer les entités indisponibles",
      search_in: "Rechercher dans", min_chars: "Afficher les résultats à partir de ce nombre de caractères", filters: "Filtres rapides",
      max_results: "Résultats affichés à la fois", sort: "Trier par", compact: "Liste compacte", show_actions: "Afficher les boutons de commande", show_entity_id: "Afficher l'ID d'entité",
    },
    help: {
      include: "Laissez tout vide pour rechercher parmi toutes les entités.",
      match: "Plusieurs valeurs dans un même champ signifient toujours\u00a0: une seule suffit.",
      labels: "S'applique aussi aux entités dont l'appareil ou la pièce porte l'étiquette.",
      states: "Par exemple on, open ou playing. L'entité n'est accessible à la recherche que tant qu'elle a cet état.",
      entities_include: "Toujours accessibles à la recherche, même si les autres champs ne correspondent pas.",
      patterns: "Par exemple _child_lock. Utilisez * comme caractère générique, comme dans switch.*_led.",
      min_chars: "Avec 0, la liste s'affiche immédiatement.",
    },
    options: {
      all: "Tous les champs remplis", any: "Au moins un champ rempli",
      state: "État", domain: "Type", area: "Pièce", label: "Étiquette", name: "Nom", active: "Actives d'abord", recent: "Dernière modification",
    },
    errors: {
      config: "Configuration non valide",
      count: "«\u00a0{key}\u00a0» doit être un nombre entier supérieur ou égal à {min}",
      choice: "«\u00a0{value}\u00a0» n'est pas valide pour «\u00a0{key}\u00a0». Valeurs possibles\u00a0: {allowed}",
      scope: "«\u00a0{key}\u00a0» doit contenir des champs comme «\u00a0domains\u00a0» ou «\u00a0labels\u00a0»",
    },
  },
};

/** Texts for a language code. "fr-CA" falls back to "fr", unknown languages to English. */
export const textsFor = (language) => {
  const code = String(language || "en").toLowerCase();
  return TEXTS[code] || TEXTS[code.split("-")[0]] || TEXTS.en;
};
const fill = (text, values) => text.replace(/\{(\w+)\}/g, (_, key) => values[key] ?? "");

/** The running frontend, for the places where Home Assistant does not hand it over. */
const currentHass = () => globalThis.document?.querySelector("home-assistant")?.hass;
const currentLanguage = () => currentHass()?.language || globalThis.navigator?.language;

/* --------------------------------------------------------------- config -- */

const SEARCH_FIELDS = ["name", "entity_id", "area", "floor", "device", "label", "domain", "state"];
const FILTERS = ["state", "domain", "area", "label"];
const SORTS = ["name", "area", "active", "recent"];
const SCOPE_KEYS = ["domains", "labels", "areas", "floors", "devices", "integrations", "device_classes", "states"];
const LIST_KEYS = [...SCOPE_KEYS, "entities", "patterns"];

const DEFAULTS = {
  hide_technical: true,
  hide_unavailable: false,
  search_in: ["name", "entity_id", "area"],
  min_chars: 0,
  filters: ["state"],
  max_results: 50,
  sort: "name",
  compact: false,
  show_actions: true,
  show_entity_id: true,
};

const toList = (value) => (value == null || value === "" ? [] : Array.isArray(value) ? value : [value]).map(String);

const toCount = (value, fallback, min, key, t) => {
  if (value == null || value === "") return fallback;
  const number = Number(value);
  if (!Number.isInteger(number) || number < min) throw new Error(fill(t.errors.count, { key, min }));
  return number;
};

const choices = (value, allowed, key, t) => {
  const list = toList(value);
  const wrong = list.find((item) => !allowed.includes(item));
  if (wrong !== undefined) throw new Error(fill(t.errors.choice, { value: wrong, key, allowed: allowed.join(", ") }));
  return list;
};

const normalizeScope = (scope, key, t) => {
  if (scope != null && (typeof scope !== "object" || Array.isArray(scope))) throw new Error(fill(t.errors.scope, { key }));
  return Object.fromEntries(LIST_KEYS.map((name) => [name, toList(scope?.[name])]));
};

/** Checks the configuration and fills in every default. Errors use the given texts. */
export const normalizeConfig = (config, t = TEXTS.en) => {
  if (!config || typeof config !== "object") throw new Error(t.errors.config);
  const merged = { ...DEFAULTS };
  for (const [key, value] of Object.entries(config)) if (value !== undefined && value !== null) merged[key] = value;
  const include = normalizeScope(config.include, "include", t);
  const [match] = choices(config.include?.match ?? "all", ["all", "any"], "match", t);
  const [sort] = choices(merged.sort, SORTS, "sort", t);
  return {
    ...merged,
    include: { ...include, match },
    exclude: normalizeScope(config.exclude, "exclude", t),
    search_in: choices(merged.search_in, SEARCH_FIELDS, "search_in", t),
    filters: choices(merged.filters, FILTERS, "filters", t),
    min_chars: toCount(config.min_chars, DEFAULTS.min_chars, 0, "min_chars", t),
    max_results: toCount(config.max_results, DEFAULTS.max_results, 1, "max_results", t),
    sort,
  };
};

/* ---------------------------------------------------------------- logic -- */

/** Makes text comparable: "Küche", "kueche" and "KUECHE" are the same. */
export const normalize = (text) =>
  String(text)
    .toLowerCase()
    .normalize("NFC")
    .replace(/ä/g, "ae")
    .replace(/ö/g, "oe")
    .replace(/ü/g, "ue")
    .replace(/ß/g, "ss")
    .replace(/œ/g, "oe")
    .replace(/æ/g, "ae")
    .replace(/’/g, "'")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[_.]/g, " ");

/** Text to search in. Also finds "Küche" when someone types "kuche". */
export const searchable = (text) => `${normalize(text)} ${normalize(String(text).normalize("NFD").replace(/[\u0300-\u036f]/g, ""))}`;

const escapeRegExp = (text) => text.replace(/[.+?^${}()|[\]\\]/g, "\\$&");

/** Without "*", text matches anywhere in the entity ID. With it, the whole ID has to match. */
const matchesPattern = (id, pattern) => {
  const text = pattern.trim().toLowerCase();
  if (!text) return false;
  if (!text.includes("*")) return id.includes(text);
  return new RegExp(`^${text.split("*").map(escapeRegExp).join(".*")}$`).test(id);
};

/** Everything known about an entity from its state, device, area and floor. */
export const describeEntity = (hass, id) => {
  const stateObj = hass.states[id];
  const entry = hass.entities?.[id];
  const device = hass.devices?.[entry?.device_id];
  const area = hass.areas?.[entry?.area_id || device?.area_id];
  const floor = hass.floors?.[area?.floor_id];
  return {
    id,
    stateObj,
    domain: id.split(".")[0],
    name: stateObj.attributes.friendly_name || id,
    areaId: area?.area_id || "",
    area: area?.name || "",
    floorId: floor?.floor_id || "",
    floor: floor?.name || "",
    deviceId: device ? entry.device_id : "",
    device: device?.name_by_user || device?.name || "",
    labels: [...new Set([...(entry?.labels || []), ...(device?.labels || []), ...(area?.labels || [])])],
    integration: entry?.platform || "",
    deviceClass: stateObj.attributes.device_class || "",
    technical: Boolean(entry?.entity_category || entry?.hidden),
  };
};

const SCOPE_TESTS = {
  domains: (item, list) => list.includes(item.domain),
  labels: (item, list) => item.labels.some((label) => list.includes(label)),
  areas: (item, list) => list.includes(item.areaId),
  floors: (item, list) => list.includes(item.floorId),
  devices: (item, list) => list.includes(item.deviceId),
  integrations: (item, list) => list.includes(item.integration),
  device_classes: (item, list) => list.includes(item.deviceClass),
  states: (item, list) => list.includes(item.stateObj.state),
  entities: (item, list) => list.includes(item.id),
  patterns: (item, list) => list.some((pattern) => matchesPattern(item.id, pattern)),
};

/** A button or scene that was never used is "unknown", but works. */
const isUnavailable = ({ domain, stateObj }) =>
  stateObj.state === "unavailable" || (stateObj.state === "unknown" && !["button", "event", "input_button", "scene"].includes(domain));

/** Decides whether an entity is searchable. Exclusions always win. */
export const inScope = (item, config) => {
  const { include, exclude } = config;
  if (LIST_KEYS.some((key) => exclude[key].length && SCOPE_TESTS[key](item, exclude[key]))) return false;
  if (config.hide_unavailable && isUnavailable(item)) return false;
  if (include.entities.includes(item.id)) return true;
  if (config.hide_technical && item.technical) return false;
  const rules = [...SCOPE_KEYS, "patterns"].filter((key) => include[key].length);
  if (!rules.length) return !include.entities.length;
  const test = (key) => SCOPE_TESTS[key](item, include[key]);
  return include.match === "any" ? rules.some(test) : rules.every(test);
};

const INACTIVE = {
  alarm_control_panel: ["disarmed"],
  alert: ["idle"],
  cover: ["closed"],
  device_tracker: ["not_home"],
  lock: ["locked"],
  media_player: ["standby", "idle"],
  person: ["not_home"],
  timer: ["idle"],
  vacuum: ["idle", "docked", "paused"],
  valve: ["closed"],
};
const STATELESS = ["button", "event", "input_button", "scene", "sensor", "number", "input_number", "select", "input_select", "text", "input_text", "weather", "zone", "image", "date", "time", "datetime", "input_datetime"];

/** "on", "off", "gone", or "other" for entities that are neither on nor off, like sensors. */
export const groupOf = (stateObj) => {
  const domain = stateObj.entity_id.split(".")[0];
  if (stateObj.state === "unavailable") return "gone";
  if (STATELESS.includes(domain)) return "other";
  if (stateObj.state === "unknown") return "gone";
  return stateObj.state === "off" || INACTIVE[domain]?.includes(stateObj.state) ? "off" : "on";
};

const TOGGLE = ["automation", "cover", "fan", "humidifier", "input_boolean", "light", "remote", "siren", "switch"];
const RUN = { button: ["press", "press"], input_button: ["press", "press"], scene: ["turn_on", "activate"], script: ["turn_on", "run"] };
const GUARDED_COVERS = ["door", "garage", "gate"];

/** The one-tap action of an entity, or null. Locks, alarms and gates only open the details. */
export const actionFor = (stateObj) => {
  const domain = stateObj.entity_id.split(".")[0];
  if (RUN[domain]) return { domain, service: RUN[domain][0], label: RUN[domain][1] };
  if (!TOGGLE.includes(domain)) return null;
  if (domain === "cover" && GUARDED_COVERS.includes(stateObj.attributes.device_class)) return null;
  const on = groupOf(stateObj) === "on";
  return { domain, service: "toggle", toggle: true, label: domain === "cover" ? (on ? "close" : "open") : on ? "on" : "off" };
};

const SORTERS = {
  name: () => 0,
  area: (a, b) => (!a.area - !b.area) || a.area.localeCompare(b.area),
  active: (a, b) => (b.group === "on") - (a.group === "on"),
  recent: (a, b) => String(b.stateObj.last_changed || "").localeCompare(String(a.stateObj.last_changed || "")),
};

export const sortItems = (items, sort) =>
  [...items].sort((a, b) => SORTERS[sort](a, b) || a.name.localeCompare(b.name, undefined, { numeric: true }) || a.id.localeCompare(b.id));

/** Applies the search text and the quick filters. The counts leave out the state filter itself. */
export const findItems = (items, query, picked) => {
  const words = normalize(query).split(/\s+/).filter(Boolean);
  const counts = { all: 0, on: 0, off: 0, gone: 0 };
  const results = [];
  for (const item of items) {
    if (picked.domain && item.domain !== picked.domain) continue;
    if (picked.area && item.areaId !== picked.area) continue;
    if (picked.label && !item.labels.includes(picked.label)) continue;
    if (!words.every((word) => item.search.includes(word))) continue;
    counts.all += 1;
    if (item.group in counts) counts[item.group] += 1;
    if (!picked.state || picked.state === "all" || picked.state === item.group) results.push(item);
  }
  return { results, counts };
};

/* --------------------------------------------------------------- editor -- */

const COMMON_DOMAINS = ["automation", "binary_sensor", "button", "camera", "climate", "cover", "fan", "humidifier", "input_boolean", "light", "lock", "media_player", "scene", "script", "sensor", "switch", "vacuum"];

const domainName = (hass, domain) => hass?.localize?.(`component.${domain}.title`) || domain.replace(/_/g, " ");

/** Builds the settings page. Home Assistant renders it with its own controls. */
export const buildForm = (hass) => {
  const t = textsFor(hass?.language || currentLanguage());
  const states = Object.values(hass?.states || {});
  const unique = (values, fallback = []) => {
    const list = [...new Set(values.filter(Boolean))].sort();
    return list.length ? list : fallback;
  };
  const domains = unique(states.map((state) => state.entity_id.split(".")[0]), COMMON_DOMAINS);
  const integrations = unique(Object.values(hass?.entities || {}).map((entry) => entry.platform));
  const deviceClasses = unique(states.map((state) => state.attributes.device_class));

  const pick = (values, label = (value) => value, custom = false) => ({
    select: { multiple: true, custom_value: custom, mode: "dropdown", options: values.map((value) => ({ value, label: label(value) })) },
  });
  const option = (value) => t.options[value] || value;
  const many = { multiple: true };

  const scope = (group) => [
    { name: "domains", selector: pick(domains, (domain) => domainName(hass, domain), true) },
    { name: "labels", selector: { label: many } },
    { name: "areas", selector: { area: many } },
    { name: "floors", selector: { floor: many } },
    { name: "devices", selector: { device: many } },
    { name: "integrations", selector: pick(integrations, (name) => domainName(hass, name), true) },
    { name: "device_classes", selector: pick(deviceClasses, undefined, true) },
    { name: "states", selector: { text: many } },
    { name: "patterns", selector: { text: many } },
    { name: "entities", selector: { entity: many }, group },
  ];
  const single = (values) => ({ select: { mode: "dropdown", options: values.map((value) => ({ value, label: option(value) })) } });
  const toggle = (name) => ({ name, default: DEFAULTS[name], selector: { boolean: {} } });

  return {
    schema: [
      { name: "title", selector: { text: {} } },
      {
        type: "expandable", name: "include", title: t.form.include, icon: "mdi:magnify-plus-outline", expanded: true,
        schema: [{ name: "match", default: "all", selector: single(["all", "any"]) }, ...scope("include")],
      },
      {
        type: "expandable", name: "exclude", title: t.form.exclude, icon: "mdi:magnify-minus-outline",
        schema: scope("exclude"),
      },
      toggle("hide_technical"),
      toggle("hide_unavailable"),
      {
        type: "expandable", name: "search", flatten: true, title: t.form.search, icon: "mdi:form-textbox",
        schema: [
          { name: "search_in", default: DEFAULTS.search_in, selector: pick(SEARCH_FIELDS, (field) => t.fields[field]) },
          { name: "min_chars", default: DEFAULTS.min_chars, selector: { number: { min: 0, max: 5, mode: "box" } } },
          { name: "placeholder", selector: { text: {} } },
        ],
      },
      {
        type: "expandable", name: "display", flatten: true, title: t.form.display, icon: "mdi:palette-outline",
        schema: [
          { name: "filters", default: DEFAULTS.filters, selector: pick(FILTERS, option) },
          { name: "sort", default: DEFAULTS.sort, selector: single(SORTS) },
          { name: "max_results", default: DEFAULTS.max_results, selector: { number: { min: 1, max: 500, mode: "box" } } },
          toggle("compact"),
          toggle("show_actions"),
          toggle("show_entity_id"),
        ],
      },
    ],
    computeLabel: (schema) => t.form[schema.name],
    computeHelper: (schema) => (schema.name === "entities" ? (schema.group === "include" ? t.help.entities_include : undefined) : t.help[schema.name]),
  };
};

/* ----------------------------------------------------------------- card -- */

const STYLE = `
  :host { display: block; }
  ha-card { padding: 16px; }
  h2 { margin: 0 0 12px; font-size: 20px; font-weight: 500; color: var(--primary-text-color); }
  [hidden] { display: none !important; }
  button, input, select { font: inherit; }
  button { cursor: pointer; }
  :is(button, input, select):focus-visible { outline: 2px solid var(--primary-color); outline-offset: 1px; }
  input {
    box-sizing: border-box; width: 100%; padding: 12px; font-size: 16px;
    color: var(--primary-text-color); background: var(--secondary-background-color);
    border: 1px solid var(--divider-color); border-radius: 8px;
  }
  .filters { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 12px; }
  .chips { display: flex; flex-wrap: wrap; gap: 8px; }
  .chip, select {
    padding: 6px 12px; border-radius: 16px; border: 1px solid var(--divider-color);
    background: var(--card-background-color, transparent); color: var(--primary-text-color); max-width: 100%;
  }
  .chip[aria-pressed=true] {
    background: var(--primary-color); border-color: var(--primary-color); color: var(--text-primary-color, #fff);
  }
  .list { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(260px, 100%), 1fr)); gap: 8px; margin-top: 12px; }
  .row { display: flex; align-items: center; gap: 8px; padding: 8px; border: 1px solid var(--divider-color); border-radius: 8px; }
  .row.gone { opacity: 0.6; }
  .info {
    flex: 1; min-width: 0; display: flex; align-items: center; gap: 12px; padding: 0;
    background: none; border: 0; border-radius: 4px; text-align: start; color: var(--primary-text-color);
  }
  .icon { flex: none; width: 24px; text-align: center; color: var(--state-icon-color); }
  .row.on .icon { color: var(--state-active-color, #ffc107); }
  .text { min-width: 0; display: flex; flex-direction: column; }
  .name, .sub { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .sub { font-size: 12px; color: var(--secondary-text-color); }
  .action {
    flex: none; min-width: 56px; padding: 6px 10px; border-radius: 16px; border: 1px solid var(--divider-color);
    background: none; color: var(--primary-text-color);
  }
  .action[aria-pressed=true] { background: var(--state-active-color, #ffc107); border-color: transparent; color: #000; }
  .action:disabled { cursor: default; }
  .note { margin-top: 12px; color: var(--secondary-text-color); }
  .more { display: block; margin: 12px auto 0; padding: 8px 16px; border: 0; border-radius: 16px; background: none; color: var(--primary-color); }
  .scope { margin-top: 12px; font-size: 12px; color: var(--secondary-text-color); }
  .compact .list { grid-template-columns: 1fr; gap: 4px; }
  .compact .row { padding: 4px 8px; }
`;

const el = (tag, className, text) => {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text !== undefined) element.textContent = text;
  return element;
};

const REGISTRIES = ["entities", "devices", "areas", "floors", "language"];

// Lets the logic above be imported outside a browser, for the tests.
const Base = globalThis.HTMLElement || class {};

export class EntityFinderCard extends Base {
  static getConfigForm() {
    return buildForm(currentHass());
  }

  static getStubConfig() {
    return { include: { domains: ["light", "switch"] } };
  }

  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this._items = new Map();
    this._rows = new Map();
    this._labelNames = {};
    this._query = "";
    this._picked = { state: "all", domain: "", area: "", label: "" };
  }

  setConfig(config) {
    this._config = normalizeConfig(config, textsFor(this._hass?.language || currentLanguage()));
    this._limit = this._config.max_results;
    for (const key of FILTERS) if (!this._config.filters.includes(key)) this._picked[key] = key === "state" ? "all" : "";
    this._items.clear();
    this._rows.clear();
    this._built = false;
    if (this._hass) this._update(true);
  }

  set hass(hass) {
    const previous = this._hass;
    this._hass = hass;
    if (!this._config) return;
    const registryChanged = !previous || REGISTRIES.some((key) => previous[key] !== hass[key]);
    if (registryChanged) this._loadLabels();
    if (previous && previous.language !== hass.language) this._built = false;
    this._update(registryChanged, previous?.states);
  }

  set preview(preview) {
    this._preview = preview;
    if (this._built) this._render();
  }

  getCardSize() {
    return this._config?.min_chars ? 2 : 8;
  }

  getGridOptions() {
    return { columns: "full", rows: "auto", min_columns: 6 };
  }

  /** The frontend only knows label IDs, so the names come from Core. */
  async _loadLabels() {
    try {
      const labels = await this._hass.callWS({ type: "config/label_registry/list" });
      const names = Object.fromEntries(labels.map((label) => [label.label_id, label.name]));
      if (JSON.stringify(names) === JSON.stringify(this._labelNames)) return;
      this._labelNames = names;
      this._update(true);
    } catch (error) {
      console.warn(`${CARD_TYPE}: label names are not available, using their IDs`, error);
    }
  }

  _build() {
    const t = (this._t = textsFor(this._hass.language));
    const config = this._config;
    const card = el("ha-card", config.compact ? "compact" : "");

    if (config.title) card.append(el("h2", "", config.title));

    const input = el("input");
    input.type = "search";
    input.autocomplete = "off";
    const fields = config.search_in.map((field) => t.fields[field]).join(", ");
    input.placeholder = config.placeholder || (fields ? fill(t.placeholder, { fields }) : t.placeholder_any);
    input.setAttribute("aria-label", input.placeholder);
    input.value = this._query;
    input.addEventListener("input", () => {
      this._query = input.value;
      this._restart();
    });

    this._filterBar = el("div", "filters");
    this._chips = [];
    this._selects = {};
    for (const key of config.filters) {
      if (key === "state") {
        const chips = el("div", "chips");
        chips.setAttribute("role", "group");
        chips.setAttribute("aria-label", t.filter_group);
        this._chips = ["all", "on", "off", "gone"].map((group) => {
          const button = el("button", "chip");
          button.type = "button";
          button.addEventListener("click", () => {
            this._picked.state = group;
            this._restart();
          });
          chips.append(button);
          return { group, button };
        });
        this._filterBar.append(chips);
      } else {
        const select = el("select");
        select.setAttribute("aria-label", t.options[key]);
        select.addEventListener("change", () => {
          this._picked[key] = select.value;
          this._restart();
        });
        this._selects[key] = select;
        this._filterBar.append(select);
      }
    }

    this._list = el("div", "list");
    this._note = el("div", "note");
    this._note.setAttribute("role", "status");
    this._more = el("button", "more");
    this._more.type = "button";
    this._more.addEventListener("click", () => {
      this._limit += this._config.max_results;
      this._render();
    });
    this._scope = el("div", "scope");

    card.append(input, this._filterBar, this._list, this._note, this._more, this._scope);
    this.shadowRoot.replaceChildren(el("style", "", STYLE), card);
    this._rows.clear();
    this._built = true;
  }

  _restart() {
    this._limit = this._config.max_results;
    this._render();
  }

  /** Looks only at entities that changed, unless a registry or the settings changed. */
  _update(everything, previousStates) {
    const { states } = this._hass;
    let changed = everything;

    for (const id of this._items.keys()) {
      if (!states[id]) {
        this._items.delete(id);
        changed = true;
      }
    }
    for (const id of Object.keys(states)) {
      if (!everything && previousStates?.[id] === states[id]) continue;
      const item = describeEntity(this._hass, id);
      if (inScope(item, this._config)) {
        this._items.set(id, this._complete(item));
        changed = true;
      } else if (this._items.delete(id)) {
        changed = true;
      }
    }

    if (!this._built) this._build();
    if (changed) {
      this._sorted = sortItems(this._items.values(), this._config.sort);
      this._updateSelects();
      this._render();
    }
  }

  _complete(item) {
    const { _hass: hass, _config: config } = this;
    item.group = groupOf(item.stateObj);
    item.stateText = hass.formatEntityState?.(item.stateObj) ?? item.stateObj.state;
    if (item.domain === "light" && item.group === "on" && item.stateObj.attributes.brightness != null) {
      item.stateText += ` ${(item.stateObj.attributes.brightness / 255).toLocaleString(hass.language, { style: "percent" })}`;
    }
    const fields = {
      name: item.name,
      entity_id: item.id,
      area: item.area,
      floor: item.floor,
      device: item.device,
      label: item.labels.map((label) => this._labelNames[label] || label).join(" "),
      domain: `${item.domain} ${domainName(hass, item.domain)}`,
      state: `${item.stateObj.state} ${item.stateText}`,
    };
    item.search = searchable(config.search_in.map((field) => fields[field]).join(" "));
    return item;
  }

  _updateSelects() {
    const values = { domain: new Map(), area: new Map(), label: new Map() };
    for (const item of this._sorted) {
      if (!values.domain.has(item.domain)) values.domain.set(item.domain, domainName(this._hass, item.domain));
      if (item.areaId) values.area.set(item.areaId, item.area);
      for (const label of item.labels) values.label.set(label, this._labelNames[label] || label);
    }
    for (const [key, select] of Object.entries(this._selects)) {
      if (this._picked[key] && !values[key].has(this._picked[key])) this._picked[key] = "";
      const options = [["", this._t[`any_${key}`]], ...[...values[key]].sort((a, b) => a[1].localeCompare(b[1]))];
      const signature = JSON.stringify(options);
      if (select.signature !== signature) {
        select.signature = signature;
        select.replaceChildren(...options.map(([value, label]) => {
          const option = el("option", "", label);
          option.value = value;
          return option;
        }));
      }
      select.value = this._picked[key];
    }
  }

  _render() {
    const { _t: t, _config: config } = this;
    const waiting = this._query.trim().length < config.min_chars;
    const { results, counts } = findItems(this._sorted, this._query, this._picked);
    const shown = waiting ? [] : results.slice(0, this._limit);

    const onOff = this._sorted.every((item) => item.group === "gone" || ["on", "off"].includes(item.stateObj.state));
    const chipText = { all: t.all, on: onOff ? t.on : t.active, off: onOff ? t.off : t.inactive, gone: t.gone };
    for (const { group, button } of this._chips) {
      button.textContent = `${chipText[group]} (${counts[group]})`;
      button.setAttribute("aria-pressed", String(group === this._picked.state));
    }
    this._filterBar.hidden = waiting || !config.filters.length;

    const wanted = new Set(shown.map((item) => item.id));
    for (const [id, row] of this._rows) {
      if (!wanted.has(id)) {
        row.root.remove();
        this._rows.delete(id);
      }
    }
    shown.forEach((item, index) => {
      let row = this._rows.get(item.id);
      if (!row) this._rows.set(item.id, (row = this._createRow(item.id)));
      if (row.item !== item) this._fillRow(row, item);
      if (this._list.children[index] !== row.root) this._list.insertBefore(row.root, this._list.children[index] || null);
    });
    this._list.hidden = !shown.length;

    this._note.textContent = !this._sorted.length
      ? t.empty_scope
      : waiting
        ? fill(t.waiting, { count: this._sorted.length, min: config.min_chars })
        : results.length ? "" : t.none;
    this._note.hidden = !this._note.textContent;

    const rest = waiting ? 0 : results.length - shown.length;
    this._more.hidden = rest <= 0;
    this._more.textContent = fill(t.more, { count: Math.min(rest, config.max_results) });

    this._scope.hidden = !this._preview;
    this._scope.textContent = fill(t.scope, { count: this._sorted.length, total: Object.keys(this._hass.states).length });
  }

  _createRow(id) {
    const root = el("div", "row");
    const info = el("button", "info");
    info.type = "button";
    const icon = el("ha-state-icon", "icon");
    const text = el("span", "text");
    const name = el("span", "name");
    const sub = el("span", "sub");
    text.append(name, sub);
    info.append(icon, text);
    info.addEventListener("click", () => {
      this.dispatchEvent(new CustomEvent("hass-more-info", { detail: { entityId: id }, bubbles: true, composed: true }));
    });
    root.append(info);

    let button;
    if (this._config.show_actions) {
      button = el("button", "action");
      button.type = "button";
      button.addEventListener("click", () => {
        const action = actionFor(this._hass.states[id]);
        if (action) this._hass.callService(action.domain, action.service, {}, { entity_id: id });
      });
      root.append(button);
    }
    return { root, info, icon, name, sub, button };
  }

  _fillRow(row, item) {
    const t = this._t;
    row.item = item;
    row.root.className = `row ${item.group}`;
    row.name.textContent = item.name;
    row.sub.textContent = [item.stateText, item.area, this._config.show_entity_id && item.id].filter(Boolean).join(" · ");
    row.info.title = item.id;
    row.info.setAttribute("aria-label", `${fill(t.details, { name: item.name })}, ${row.sub.textContent}`);
    row.icon.hass = this._hass;
    row.icon.stateObj = item.stateObj;

    if (!row.button) return;
    const action = actionFor(item.stateObj);
    row.button.hidden = !action;
    if (!action) return;
    const pressed = action.label === "on" || action.label === "off";
    row.button.textContent = item.group === "gone" ? "–" : t[action.label];
    row.button.disabled = item.group === "gone";
    row.button.setAttribute("aria-label", pressed ? fill(t.toggle, { name: item.name }) : fill(t.action, { action: t[action.label], name: item.name }));
    if (pressed) row.button.setAttribute("aria-pressed", String(action.label === "on"));
    else row.button.removeAttribute("aria-pressed");
  }
}

if (globalThis.customElements && !customElements.get(CARD_TYPE)) {
  customElements.define(CARD_TYPE, EntityFinderCard);
  window.customCards = window.customCards || [];
  window.customCards.push({
    type: CARD_TYPE,
    name: "MC Entity Finder Card",
    // Read when the card picker opens, because the language is not known yet while this file loads.
    get description() {
      return textsFor(currentLanguage()).description;
    },
    preview: true,
  });
}
