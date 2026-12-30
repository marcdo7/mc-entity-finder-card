// A made-up home, used by the tests and for the screenshots.
const areas = { living: ["Living room", "ground"], kitchen: ["Kitchen", "ground"], bedroom: ["Bedroom", "upper"], garden: ["Garden", "outside"] };
const rows = [
  // id, name, state, area, extra attributes, registry entry
  ["light.ceiling", "Ceiling light", "on", "living", { brightness: 180 }, { platform: "hue" }],
  ["light.reading_lamp", "Reading lamp", "off", "living", {}, { platform: "hue", labels: ["cozy"] }],
  ["light.kueche_spuele", "Küche Spüle", "on", "kitchen", { brightness: 255 }, { platform: "zha" }],
  ["light.lantern", "Garden lantern", "unavailable", "garden", {}, { platform: "zha", labels: ["cozy"] }],
  ["switch.coffee_machine", "Coffee machine", "on", "kitchen", {}, { platform: "shelly" }],
  ["switch.coffee_child_lock", "Coffee machine child lock", "off", "kitchen", {}, { platform: "shelly", entity_category: "config" }],
  ["cover.bedroom_blind", "Bedroom blind", "open", "bedroom", { device_class: "blind" }, { platform: "zha" }],
  ["cover.garage", "Garage door", "closed", "garden", { device_class: "garage" }, { platform: "shelly" }],
  ["lock.front_door", "Front door", "locked", "living", {}, { platform: "matter" }],
  ["binary_sensor.kitchen_window", "Kitchen window", "on", "kitchen", { device_class: "window" }, { platform: "zha" }],
  ["sensor.bedroom_temperature", "Bedroom temperature", "20.5", "bedroom", { device_class: "temperature", unit_of_measurement: "°C" }, { platform: "zha", device_id: "climate_sensor", area_id: null }],
  ["scene.movie_night", "Movie night", "unknown", "living", {}, { platform: "homeassistant" }],
];

export const createHass = (language = "en") => ({
  language,
  states: Object.fromEntries(rows.map(([entity_id, friendly_name, state, , attributes]) => [
    entity_id, { entity_id, state, attributes: { friendly_name, ...attributes }, last_changed: "2026-01-01T00:00:00Z" },
  ])),
  entities: Object.fromEntries(rows.map(([entity_id, , , area_id, , entry]) => [entity_id, { entity_id, area_id, labels: [], ...entry }])),
  devices: { climate_sensor: { id: "climate_sensor", name: "Climate sensor", area_id: "bedroom", labels: ["battery"] } },
  areas: Object.fromEntries(Object.entries(areas).map(([area_id, [name, floor_id]]) => [area_id, { area_id, name, floor_id, labels: [] }])),
  floors: { ground: { floor_id: "ground", name: "Ground floor" }, upper: { floor_id: "upper", name: "Upper floor" }, outside: { floor_id: "outside", name: "Outside" } },
});
