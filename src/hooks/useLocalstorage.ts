import { useSyncExternalStore } from "react"

function subscribe(callback: () => void) {
  window.addEventListener("localstorage-update", callback)
  window.addEventListener("storage", callback)
  return () => {
    window.removeEventListener("localstorage-update", callback)
    window.removeEventListener("storage", callback)
  }
}

let lastValue: string | null = null
let lastParsed: unknown = null

function getSnapshot<T>(key: string): T | null {
  if (typeof window === "undefined") return null

  const current = localStorage.getItem(key)

  if (current === lastValue) {
    return lastParsed as T | null
  }

  lastValue = current

  try {
    lastParsed = current ? JSON.parse(current) : null
  } catch {
    lastParsed = null
  }

  return lastParsed as T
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
