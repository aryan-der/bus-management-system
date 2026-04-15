import { useTheme } from '../theme-provider'
import { Moon, Sun } from 'lucide-react'

const ThemeToggle = () => {
      const { theme, setTheme } = useTheme()

  const isDark =
    theme === "dark" ||
    (theme === "system" &&
      window.matchMedia("(prefers-color-scheme: dark)").matches)

  const toggleTheme = () => {
    setTheme(isDark ? "light" : "dark")
  }
  return (
    <>
       <button
        onClick={toggleTheme}
        className="rounded-md p-2 transition hover:bg-gray-200 dark:hover:bg-gray-700 cursor-pointer"
      >
        {isDark ? <Sun size={18} /> : <Moon size={18} />}
      </button>
    </>
  )
}

export default ThemeToggle
