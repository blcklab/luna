# Luna Playground examples

This directory contains the saved Scriptoria module examples for `@blcklab/luna@0.1.12`.

Every example uses the browser-safe ESM entry at `dist/index.js`. Saved runners export `run({ module, inputs })`; package exports are available through `module`, and control values through `inputs`.

The module adapter is intentional: Luna is a deterministic calculation library and does not require browser DOM access. Visual examples return sanitized HTML for Scriptoria's secure no-script preview, while structured examples use cards, tables, or JSON.
