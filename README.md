# ascii-aquarium
A tiny aquarium inside your terminal.

Built with Bun, React, and OpenTUI

<img width="280" height="67" alt="image" src="https://github.com/user-attachments/assets/d4b9fab3-ca9f-43ab-a931-a89c01a72919" />

## How to run

To install dependencies:

```bash
bun install
```

To run:

```bash
bun run index.ts
```

To type check:

```bash
bun check
```

## Controls

| Key | Function |
| --- | --- |
| `f` or `space` | Drop food |
| `a` | Add fish |
| `x` | Remove fish |
| `c` | Clear falling food |
| `p` | Pause / unpause |
| `r` | Reset |
| `q` or `esc` | Quit |

## Features
- Fish swim around the tank
- Fish chas and eat falling food
- Bubbles rise around the tank
- Add or remove fishes
- counter for fish, food, and food eaten

Run `bun lint` to find problems in the code and `bun fmt` to format it.

This project was created using `bun init` in bun v1.5.0. [Bun](https://bun.com) is a fast all-in-one JavaScript runtime.
