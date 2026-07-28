# Luna documentation

Luna is a lightweight TypeScript astronomy engine for lunar position, direction vectors, phase, illumination, moonrise, moonset, distance, alignment, and qualitative tide estimates.

## Install

```bash
npm install @blcklab/luna
```

## Quick start

```ts
import { luna } from "@blcklab/luna"

const moon = luna(14.5995, 120.9842)
const state = moon.at(new Date("2026-07-28T15:00:00Z"))

console.log(state.phase)
console.log(state.position)
console.log(state.times)
```

```javascript playground
const state = module.luna(14.5995, 120.9842).at(
  new Date("2026-07-28T15:00:00Z"),
)

return {
  phase: state.phase.name,
  illumination: `${state.phase.illuminationPercent}%`,
  altitude: state.position.altitude,
  azimuth: state.position.azimuth,
  visible: state.isVisible,
}
```

## Core exports

- `luna(lat, lng)` creates a calculator bound to one observer location.
- `getMoon({ lat, lng, date })` returns the complete lunar state.
- `getMoonPosition(date, lat, lng)` returns altitude, azimuth, distance, angular diameter, and bright-limb angle.
- `getDirection(altitude, azimuth)` returns a normalized X-east, Y-up, Z-north vector.
- `getMoonPhase(date)` returns phase name, age, illumination, and angle.
- `getMoonRiseSet(date, lat, lng)` returns rise/set or always-up/never-up flags.
- `getMoonAlignment(date)` returns moon–sun alignment information.
- `getMoonTide(date)` returns a qualitative spring/neap/normal estimate.

## Playground

See [Playground guide](./playground.md) for the complete interactive example catalog.
