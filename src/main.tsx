import { createRoot } from "react-dom/client"

import "./index.css"
import App from "./App.tsx"
import { Providers } from "./Providers/index.tsx"
import { Toaster } from "sonner"

createRoot(document.getElementById("root")!).render(
  <Providers>
    <App />
    <Toaster position="top-right"/>
  </Providers>
)
