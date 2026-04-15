import ThemeToggle from "../custom/ThemeToggle"
import { SidebarTrigger } from "../ui/sidebar"

const Navbar = () => {
  return (
    <div className="flex h-13 items-center justify-between px-4">
      <div className="flex items-center gap-2">
        <SidebarTrigger className="h-7 w-7 cursor-pointer" />
        <span className="text-lg font-bold">BMS</span>
      </div>

      {/* Theme Toggle */}
      <ThemeToggle />
    </div>
  )
}

export default Navbar
