import { createCliRenderer } from "@opentui/core"
import { createRoot, useKeyboard, useRenderer } from "@opentui/react"
import { useEffect, useState } from "react"

const width = 72
const height = 20
const fishColors = ["#ffb347", "#ff7b6b", "#ffd93d", "#6bcbff", "#ff9ff3", "#7df9ff"]

function randomFish(id: number) {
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

function app() {
 const renderer = useRenderer()
 const [fishes, setFishes] = useState(() => [0, 1, 2, 3, 4, 5, 6, 7].map(randomFish))
 const [foods, setFoods] = useState<any[]>([])
 const [bubbles, setBubbles] = useState(() => {
  return Array.from({ length: 24 }, () => ({
   x: Math.random() * width,
   y: Math.random() * height,
   speed: 0.08 + Math.random() * 0.2
  }))
 })
 const [tick, setTick] = useState(0)
 const [paused, setPaused] = useState(false)
 const [eaten, setEaten] = useState(0)
 const [nextId, setNextId] = useState(8)

 useEffect(() => {
  if (paused) return
  setTick(t => t + 1)

  setFoods(oldFoods => {
   return oldFoods
    .map(food => ({...food, y: food.y + 0.22, x: food.x + Math.sin(food.y) * 0.08}))
   .filter(food => food.y < height - 1)
   })
 })
}