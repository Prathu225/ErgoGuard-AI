// Copies the MediaPipe vision WASM runtime from the pinned npm package into public/, so the browser can
// load it from /mediapipe/wasm/. Runs automatically before `npm run dev` and `npm run build`.
import { cp, mkdir } from 'node:fs/promises'

const SOURCE_DIR = new URL('../node_modules/@mediapipe/tasks-vision/wasm/', import.meta.url)
const TARGET_DIR = new URL('../public/mediapipe/wasm/', import.meta.url)

// Only the vision files are needed for Pose Landmarker. The mask-tracker files are not used.
const FILES = [
  'vision_wasm_internal.js',
  'vision_wasm_internal.wasm',
  'vision_wasm_module_internal.js',
  'vision_wasm_module_internal.wasm',
]

await mkdir(TARGET_DIR, { recursive: true })
for (const file of FILES) {
  await cp(new URL(file, SOURCE_DIR), new URL(file, TARGET_DIR))
}
console.log(`MediaPipe WASM runtime copied: ${FILES.length} files -> public/mediapipe/wasm/`)
