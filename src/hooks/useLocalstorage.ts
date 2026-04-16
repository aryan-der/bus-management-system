import { useSyncExternalStore } from "react"

function subscribe(callback: () => void) {
  window.addEventListener("localstorage-update", callback)
  window.addEventListener("storage", callback)
  return () => {
    window.removeEventListener("localstorage-update", callback)
    window.removeEventListener("storage", callback)
  }
}

// ✅ Global cache ne map ma convert karo - per key cache
const cache = new Map<string, { raw: string | null; parsed: unknown }>()

function getSnapshot<T>(key: string): T | null {
  if (typeof window === "undefined") return null

  const current = localStorage.getItem(key)
  const cached = cache.get(key)

  // ✅ Same value hoy to cached return karo
  if (cached && cached.raw === current) {
    return cached.parsed as T | null
  }

  let parsed: unknown = null
  try {
    parsed = current ? JSON.parse(current) : null
  } catch {
    parsed = null
  }

  // ✅ Per key cache update karo
  cache.set(key, { raw: current, parsed })

  return parsed as T
}

export default function useLocalStorage<T = unknown>(key: string) {
  const value = useSyncExternalStore(
    subscribe,
    () => getSnapshot<T>(key),
    () => null
  )

  const setValue = (data: T) => {
    localStorage.setItem(key, JSON.stringify(data))
    window.dispatchEvent(new Event("localstorage-update"))
  }

  const removeValue = () => {
    localStorage.removeItem(key)
    window.dispatchEvent(new Event("localstorage-update"))
  }

  return {
    value,
    setValue,
    removeValue,
  }
}