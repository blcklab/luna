# Luna Playground

Start with the Lunar Dashboard to see the Moon's phase, position, and rise and set times together. Change the location or date to see what moves.

```javascript playground
const moon = module.luna(14.5995, 120.9842)
const state = moon.at(new Date("2026-07-28T15:00:00Z"))

return {
  phase: state.phase.name,
  illumination: `${state.phase.illuminationPercent}%`,
  altitude: state.position.altitude,
  azimuth: state.position.azimuth,
  moonrise: state.times.rise?.toISOString() ?? null,
  moonset: state.times.set?.toISOString() ?? null,
}
```

## More examples

| If you want to... | Try |
| --- | --- |
| See how the Moon changes through the month | Eight-Phase Wheel, Illumination Curve, or Monthly Phase Calendar |
| Follow the Moon across the sky | Moon Position Compass, Hourly Moon Path, or Visibility Window |
| Compare rise and set times | Monthly Rise & Set Calendar or Polar Moon Conditions |
| Use the Moon in a 3D scene | 3D Direction Vector or Frame Update Series |
| Explore distance and alignment | Distance & Angular Size, Moon-Sun Alignment, or Tide Strength Cycle |

The approximate phase markers come from hourly samples. Rise and set examples use UTC calendar days.

[Browse the example source](../.scriptoria/playground/luna/examples) or read the [API guide](./index.md).
