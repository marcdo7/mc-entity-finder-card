# MC Entity Finder Card

A search box for your Home Assistant dashboard. Find an entity by typing a few letters, narrow the list with quick filters, and control it right there. You decide which entities can be found: by type, label, area, floor, device, integration, device class or state.

![The card with search box, quick filters and results](docs/card-light.png)

<img src="docs/card-dark.png" alt="The card on a phone in dark mode" width="320">

- Set up entirely in the visual editor, no YAML needed
- Finds "Küche" whether you type `küche`, `kueche` or `kuche`
- Follows your theme, works with a keyboard
- Available in English, German and French

<!-- ha-marketplace:exclude-start -->

## Installation

Requires Home Assistant 2026.11 or newer.

Go to **Settings** > **Marketplace**, search for **MC Entity Finder Card**, and install it.

If the search does not find it, open the repository directly:

[![Open your Home Assistant instance and open a repository in the Marketplace.](https://my.home-assistant.io/badges/marketplace_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=marcdo7&repository=mc-entity-finder-card&category=plugin)

Or select **Add from link** in the Marketplace and enter the address of this repository.

<!-- ha-marketplace:exclude-end -->

After installing, reload your browser. Then edit a dashboard, select **Add card**, and look for **MC Entity Finder Card**.

## Settings

### What can be searched

Leave all fields empty to search every entity. Otherwise, fill in the fields you need:

| Field | YAML key | Matches |
| --- | --- | --- |
| Entity types | `domains` | Lights, switches, covers, sensors, ... |
| Labels | `labels` | A label on the entity, its device or its area |
| Areas | `areas` | The area of the entity, or of its device |
| Floors | `floors` | All areas on a floor |
| Devices | `devices` | All entities of a device |
| Integrations | `integrations` | For example `hue` or `zha` |
| Device classes | `device_classes` | For example `window` or `temperature` |
| States | `states` | Only while the entity has this state, for example `on` |
| Text in the entity ID | `patterns` | `_lamp` anywhere in the ID, or `light.*_lamp` for the whole ID |
| Individual entities | `entities` | Always searchable, whatever the other fields say |

Several values in one field mean "one of these". Several fields have to match all together. Set `match: any` to make one field enough.

### What is never shown

The same fields again, under `exclude`. One match is enough to hide an entity, and exclusions always win.

### Other options

| Option | YAML key | Default |
| --- | --- | --- |
| Hide configuration, diagnostic and hidden entities | `hide_technical` | `true` |
| Hide unavailable entities | `hide_unavailable` | `false` |
| Search in | `search_in` | `name`, `entity_id`, `area` (also: `floor`, `device`, `label`, `domain`, `state`) |
| Show results after this many characters | `min_chars` | `0` |
| Placeholder | `placeholder` | Names the searched fields |
| Quick filters | `filters` | `state` (also: `domain`, `area`, `label`) |
| Sort by | `sort` | `name` (or `area`, `active`, `recent`) |
| Results shown at once | `max_results` | `50` |
| Compact list | `compact` | `false` |
| Show control buttons | `show_actions` | `true` |
| Show entity ID | `show_entity_id` | `true` |
| Title | `title` | None |

While you edit the card, it shows how many of your entities are searchable with the current settings.

To show the whole card only at certain times or for certain people, use the **Visibility** tab that Home Assistant offers for every card.

## Examples

All lights and switches, without child locks:

```yaml
type: custom:mc-entity-finder-card
include:
  domains: [light, switch]
exclude:
  patterns: [_child_lock]
```

Which windows and doors are open?

```yaml
type: custom:mc-entity-finder-card
title: Open right now
include:
  device_classes: [window, door]
  states: ["on"]
```

A small search box that stays empty until you type:

```yaml
type: custom:mc-entity-finder-card
min_chars: 2
max_results: 8
compact: true
filters: []
```

## Good to know

- Locks, alarm panels, garage doors and gates have no button in the list, so nobody opens them by accident. Select the entity to control it in its details.
- Hiding an entity here only affects this card. It is not a way to restrict access.

## Development

The card is one plain JavaScript file without dependencies or a build step: `dist/mc-entity-finder-card.js`.

```sh
npm test                       # tests of the search and filter rules
python3 -m http.server 8765    # then open http://localhost:8765/test/demo.html
```

### Translations

The card uses the language set in your Home Assistant profile, and English if that language is not available yet.

To add a language, open `dist/mc-entity-finder-card.js`, copy the `en` block in `TEXTS`, and use the language code as its key, for example `nl`. Translate the values and keep placeholders such as `{count}` as they are. `npm test` tells you if something is missing. To see the result, open the demo page with `?lang=nl` at the end of the address.

## Use of AI

The code and documentation of this project were generated with the help of AI (Claude by Anthropic).

## License

Copyright 2026 marcdo7

Licensed under the [Apache License 2.0](LICENSE).
