import { Bus, Phone, ReceiptText } from "lucide-react"

type BusListType = {
  numberPlate: string
  driver: string
}

const BusesData: BusListType[] = [
  {
    numberPlate: "GJ-08-AK-0008",
    driver: "Vivek Jat",
  },
  {
    numberPlate: "GJ-18-AK-7573",
    driver: "Tushar Ravat",
  },
  {
    numberPlate: "GJ-24-AK-9834",
    driver: "Ketan Bhau",
  },
]

const BusList = () => {
  return (
    <div className="space-y-4">
      {BusesData.map((bus, index) => (
        <div
          key={index}
          className="flex cursor-pointer items-center justify-between rounded-lg border p-3 hover:bg-accent"
        >
          {/* Left Icon */}
          <div>
            <Bus className="text-red-800" />
          </div>

          {/* Bus Info */}
          <div className="ml-4 flex flex-1 flex-col">
            <p className="font-semibold text-muted-foreground">
              {bus.numberPlate}
            </p>
            <p className="text-sm text-muted-foreground">{bus.driver}</p>
          </div>

          {/* Actions */}
          <div className="flex gap-2">
            <button className="cursor-pointer rounded-md p-2 hover:bg-background">
              <ReceiptText size={18} />
            </button>
            <button className="cursor-pointer rounded-md p-2 hover:bg-background">
              <Phone size={18} />
            </button>
          </div>
        </div>
      ))}
    </div>
  )
}

export default BusList
