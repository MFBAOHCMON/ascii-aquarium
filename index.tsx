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

function App() {
 const renderer = useRenderer()
 const [fishes, setFishes] = useState<any[]>(() => [0, 1, 2, 3, 4, 5, 6, 7].map(randomFish))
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
  const timer = setInterval(() => {
   if (paused) return
   setTick(t => t + 1)

   setFoods(oldFoods => {
    return oldFoods
     .map(food => ({ ...food, y: food.y + 0.22, x: food.x + Math.sin(food.y) * 0.08 }))
     .filter(food => food.y < height - 1)
   })

   setBubbles(oldBubbles => {
    return oldBubbles.map(bubble => {
     let y = bubble.y - bubble.speed
     if (y < 1) y = height - 2
     return { ...bubble, y: y }
    })
   })

   setFishes(oldFishes => {
    return oldFishes.map(fish => {
     let target: any = null
     let best = 999
     foods.forEach(food => {
      const dist = Math.abs(food.x - fish.x) + Math.abs(food.y - fish.y)
      if (dist < best) {
       best = dist
       target = food
      }
     })

     let x = fish.x
     let y = fish.y + Math.sin(tick * 0.35 + fish.phase) * 0.08
     let dir = fish.dir

     if (target && best < 26) {
      dir = target.x >= fish.x ? 1 : -1
      x += dir * fish.speed * 1.7
      y += Math.sign(target.y - fish.y) * 0.18
      if (best < 2.2) {
       setFoods(old => old.filter(food => food !== target))
       setEaten(count => count + 1)
      }
     } else {
      x += dir * fish.speed
     }

     if (x > width - 8) dir = -1
     if (x < 2) dir = 1
     y = Math.max(1, Math.min(height - 3, y))
     return { ...fish, x: x, y: y, dir: dir }
    })
   })
  }, 110)
  return () => clearInterval(timer)
 }, [paused, foods, tick])

 useKeyboard((key) => {
  if (key.name === "q" || key.name == "escape") renderer.destroy()
  if (key.name === "f" || key.name == "space") {
   setFoods(old => [
    ...old,
    { x: 6 + Math.random() * (width - 12), y: 1 },
    { x: 6 + Math.random() * (width - 12), y: 1 },
    { x: 6 + Math.random() * (width - 12), y: 1 }
   ])
  }
  if (key.name === "a") {
   setFishes(old => [...old, randomFish(nextId)])
   setNextId(id => id + 1)
  }
  if (key.name === "x") {
   setFishes(old => old.length > 1 ? old.slice(0, -1) : old)
  }
  if (key.name === "c") setFoods([])
  if (key.name === "p") setPaused(p => !p)
  if (key.name === "r") {
   setFishes([0, 1, 2, 3, 4, 5, 6, 7].map(randomFish))
   setFoods([])
   setEaten(0)
  }
 })

 const grid = Array.from({ length: height }, () => Array(width).fill(" "))

 bubbles.forEach(bubble => {
  const x = Math.floor(bubble.x)
  const y = Math.floor(bubble.y)
  if (grid[y] && grid[y][x] === " ") grid[y][x] = "o"
 })

 foods.forEach(food => {
  const x = Math.floor(food.x)
  const y = Math.floor(food.y)
  if (grid[y]) grid[y][x] = "*"
 })

 fishes.forEach(fish => {
  const sprite = fish.size === 2
   ? (fish.dir === 1 ? "><(((o>" : "<o)))><")
   : (fish.dir === 1 ? "><>" : "<><")
  const x = Math.floor(fish.x)
  const y = Math.floor(fish.y)
  for (let i = 0; i < sprite.length; i++) {
   if (grid[y] && x + i >= 0 && x + i < width) grid[y][x + i] = sprite[i]
  }
 })

 for (let x = 0; x < width; x++) {
  grid[0]![x] = x % 4 === 0 ? "~" : "-"
  grid[height - 1]![x] = x % 5 === 0 ? "Y" : "_"
 }

 return (
  <box flexDirection="column" padding={1}>
   <text fg="#7df9ff">{`ASCII AQUARIUM ${paused ? "(paused)" : ""}`}</text>
   <text fg="#888888">{`fish: ${fishes.length}   food eaten: ${eaten}   food falling: ${foods.length}`}</text>
   {grid.map((row, i) => (
    <text key={i} fg={i === 0 ? "#6bcbff" : i === height - 1 ? "#12805c" : "#cfeeff"}>{row.join("")}</text>
   ))}
   <text fg="#888888">{"f/space drop food, a add fish, x remove fish, c clear food, p pause, r reset, q quit"}</text>
  </box>
 ) // got ai to fix return block
}

const renderer = await createCliRenderer()
createRoot(renderer).render(<App />)