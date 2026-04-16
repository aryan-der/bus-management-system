import { Bus, MonitorCheck, PanelTopClose } from "lucide-react"
import { cn } from "@/lib/utils"
import type { ReactElement } from "react"

type CardPropsType = {
  title: string
  value: number
  variant: string
  icon: ReactElement
}

const CardData: CardPropsType[] = [
  {
    title: "Buses",
    value: 8,
    variant: "bg-blue-400 text-white",
    icon: <Bus size={20} />,
  },
  {
    title: "Employees",
    value: 22,
    variant: "bg-red-400 text-white",
    icon: <PanelTopClose size={20} />,
  },
  {
    title: "Today Cost",
    value: 4000,
    variant: "bg-yellow-400 text-white",
    icon: <MonitorCheck size={20} />,
  },
  {
    title: "Today Earning",
    value: 24000,
    variant: "bg-green-400 text-white",
    icon: <MonitorCheck size={20} />,
  },
]

// 🔹 Reusable Card Component
export function Card({ data }: { data: CardPropsType }) {
  return (
    <div className="flex cursor-pointer items-center gap-5 rounded-2xl border bg-background p-5 text-card-foreground shadow-sm transition-all hover:shadow-md">
      {/* Icon Box */}
      <div
        className={cn(
          "flex h-13 w-13 items-center justify-center rounded-xl",
          data.variant
        )}
      >
        {data.icon}
      </div>
      <div>
        <h2 className="mt-1 text-2xl font-bold">{data.value}</h2>
        <p className="text-sm text-muted-foreground">{data.title}</p>
      </div>
    </div>
  )
}

// 🔹 Dashboard Grid
const DashboardCard = () => {
  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {CardData.map((item, index) => (
        <Card key={index} data={item} />
      ))}
    </div>
  )
}

export default DashboardCard
