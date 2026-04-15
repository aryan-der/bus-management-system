import { type ReactNode } from "react"
import {
  SidebarProvider,
} from "@/components/ui/sidebar"
import { TooltipProvider } from "@/components/ui/tooltip"
import { ThemeProvider } from "@/components/theme-provider"
import { BrowserRouter } from "react-router-dom"

export function Providers({ children }: { children: ReactNode }) {
  return (
    <TooltipProvider>
      <ThemeProvider>
        <BrowserRouter>
        <SidebarProvider>{children}</SidebarProvider>
        </BrowserRouter>
      </ThemeProvider>
    </TooltipProvider>
  )
}