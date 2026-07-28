# Luna Playground

The Luna Playground contains 25 editable examples covering every public export and common astronomy workflows.

Luna uses Scriptoria's `module` adapter because it is a pure calculation package. Code runs inside a disposable Web Worker. Visual examples return safe HTML to Scriptoria's isolated no-script preview; structured examples use cards, tables, or JSON.

## Example groups

### Getting Started

- **Lunar Dashboard** — complete visual state for one place and instant.
- **Basic Lunar Snapshot** — compact cards from `getMoon()`.
- **Bound Calculator API** — repeated queries through `luna(lat, lng)`.

### Phase & Illumination

- Eight-Phase Wheel
- Illumination Curve
- Monthly Phase Calendar
- Approximate Phase Markers
- Lunation Progress

### Position & Direction

- Moon Position Compass
- Hourly Moon Path
- Visibility Window
- World Position Comparison
- 3D Direction Vector
- Bright Limb Orientation

### Rise, Set & Polar

- Moonrise & Moonset Timeline
- Monthly Rise & Set Calendar
- Polar Moon Conditions

### Distance, Alignment & Tides

- Distance & Angular Size
- Monthly Distance Cycle
- Tide Strength Cycle
- Moon–Sun Alignment

### Simulation & Reliability

- Virtual Moon State
- Frame Update Series
- Timezone Equivalence
- Deterministic Results

## Inline examples

### Phase

```javascript playground
const phase = module.getMoonPhase(
  new Date("2026-07-28T15:00:00Z"),
)

return {
  name: phase.name,
  age: phase.age,
  illuminationPercent: phase.illuminationPercent,
  angle: phase.angle,
}
```

### Position

```javascript playground
return module.getMoonPosition(
  new Date("2026-07-28T15:00:00Z"),
  14.5995,
  120.9842,
)
```

### Direction vector

```javascript playground
const position = module.getMoonPosition(
  new Date("2026-07-28T15:00:00Z"),
  14.5995,
  120.9842,
)

return module.getDirection(position.altitude, position.azimuth)
```

### Full state

```javascript playground
return module.getMoon({
  lat: 14.5995,
  lng: 120.9842,
  date: new Date("2026-07-28T15:00:00Z"),
})
```

## Notes

- Rise/set scans use UTC calendar days.
- Atmospheric refraction and lunar parallax corrections are included in altitude.
- Approximate phase markers are found by hourly sampling around the selected date; they are demonstrations, not high-precision event ephemerides.
- Tide results are qualitative alignment-and-distance estimates, not local tide-height predictions.
- Exact package version `0.1.12` is pinned for reproducible examples.
