import { type ReactNode } from "react";
import { SidebarProvider } from "@/components/ui/sidebar";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/components/theme-provider";
import { BrowserRouter } from "react-router-dom";
import { UserProvider } from "@/context/user/userContext";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query"; 

const queryClient = new QueryClient()

export function Providers({ children }: { children: ReactNode }) {
  return (
    <QueryClientProvider client={queryClient}> 
      <UserProvider>
        <TooltipProvider>
          <ThemeProvider>
            <BrowserRouter>
              <SidebarProvider>{children}</SidebarProvider>
            </BrowserRouter>
          </ThemeProvider>
        </TooltipProvider>
      </UserProvider>
    </QueryClientProvider>
  );
}