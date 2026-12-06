# Luna API guide

Use `luna(lat, lng)` when you want to look up the Moon from the same place more than once. Pass latitude and longitude in degrees, with north and east positive.

```ts
import { luna } from "@blcklab/luna"

const moon = luna(14.5995, 120.9842) // Manila, Philippines
const date = new Date("2026-07-28T15:00:00Z")

const state = moon.at(date)
console.log(state.phase.name, state.isVisible)
```

| Method | What it returns |
| --- | --- |
| `moon.now()` | The full state for the current time. |
| `moon.at(date)` | The full state for a specific time. `moon.getMoon(date)` does the same thing. Both default to the current time. |
| `moon.position(date?)` | The position and apparent size for the given time, or now if you omit the date. |

## Reading the results

The full state is typed as `MoonTimes`.

| Field | What it means |
| --- | --- |
| `position` | Altitude in degrees above the horizon, azimuth in degrees clockwise from north, and distance from Earth's center in kilometers. It also gives the Moon's apparent diameter and the angle of its lit edge relative to celestial north, both in degrees. |
| `direction` | A unit vector with `x` pointing east, `y` up, and `z` north. |
| `phase` | One of eight phase names, approximate age in days, illumination from 0 to 1, rounded illumination percentage, and phase angle in degrees. |
| `times` | `rise` and `set` are `Date` objects when Luna finds a crossing on the UTC day, and `null` otherwise. `alwaysUp` and `neverUp` describe days when the Moon stays above or below the horizon. |
| `alignment` | The Moon-Sun longitude difference in degrees, plus flags for near-new and near-full alignment. |
| `tide` | A qualitative `spring`, `neap`, or `normal` estimate with a relative strength score based on alignment and lunar distance. |
| `isVisible` | `true` when the Moon's calculated altitude is above the horizon. |

Altitude includes corrections for atmospheric refraction and lunar parallax.

## Standalone functions

Import any of these directly from `@blcklab/luna`.

| Function | What it returns |
| --- | --- |
| `getMoon({ lat, lng, date })` | The full state for one location. The date defaults to now. |
| `getMoonPosition(date, lat, lng)` | The `position` fields. |
| `getDirection(altitude, azimuth)` | A unit vector from two angles in degrees. |
| `getMoonPhase(date)` | The `phase` fields. |
| `getMoonRiseSet(date, lat, lng)` | The `times` fields for the UTC day. |
| `getMoonAlignment(date)` | The `alignment` fields. |
| `getMoonTide(date)` | The `tide` fields. |

## Place the Moon in a Three.js scene

If your scene uses Y-up and positive Z for north, multiply the direction by the radius of your sky dome. Here `moonMesh` is your existing Moon mesh.

```ts
const { direction } = moon.at(date)
const skyRadius = 1000

moonMesh.position.set(
  direction.x * skyRadius,
  direction.y * skyRadius,
  direction.z * skyRadius,
)
```

[Try the playground examples](./playground.md)
