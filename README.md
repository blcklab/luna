<p align="center">
 <img
  src="https://cdn.jsdelivr.net/gh/blcklab/luna@main/docs/logo.png"
  alt="Luna logo"
  width="110"
/>
</p>

# Luna

<p align="left">
  <img src="https://img.shields.io/npm/v/@blcklab/luna?style=flat-square" alt="npm version" />
  <img src="https://img.shields.io/npm/dm/@blcklab/luna?style=flat-square" alt="downloads" />
  <img src="https://github.com/blcklab/luna/actions/workflows/test.yml/badge.svg?style=flat-square" alt="tests" />
  <img src="https://img.shields.io/github/license/blcklab/luna?style=flat-square" alt="license" />
</p>

Luna tells you where the Moon is, how much of it is lit, and when it rises and sets for a given location. It works in JavaScript and TypeScript, in the browser or Node.js, with no runtime dependencies.

## Get started

```sh
npm install @blcklab/luna
```

```ts
import { luna } from "@blcklab/luna"

const moon = luna(14.5995, 120.9842) // Manila, Philippines
const { phase, position, times } = moon.now()

console.log(phase.name, phase.illuminationPercent)
console.log(position.altitude, position.azimuth)
console.log(times.rise, times.set)
```

Coordinates are in degrees, with positive longitude east of Greenwich. Moonrise and moonset are calculated for the UTC day and can each be `null`.

See the [API guide](https://github.com/blcklab/luna/blob/main/docs/index.md) for return values and standalone functions, or try the [playground examples](https://github.com/blcklab/luna/blob/main/docs/playground.md).

[MIT License](https://github.com/blcklab/luna/blob/main/LICENSE)
