import { createCliRenderer } from "@opentui/core"
import { createRoot, useKeyboard, useRenderer } from "@opentui/react"
import { useEffect, useState } from "react"

const width = 72
const height = 20
const fishColors = ["#ffb347", "#ff7b6b", "#ffd93d", "#6bcbff", "#ff9ff3", "#7df9ff"]

function randomFish(id) {
 return {
  id: id,
  x: 4 + Math.random() * (width - 12),
  y: 2 + Math.random() * (height - 5),
  dir: Math.random() > 0.5 ? 1 : -1,
  speed: 0.25 + Math.random() * 0.55,
  phase: Math.random() * 10,
  color: fishColors[id % fishColors.length],
  size: Math.random() > 0.75 ? 2 : 1
 }
}