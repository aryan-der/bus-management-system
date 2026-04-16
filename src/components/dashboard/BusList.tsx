import { ArrowRight, Bus, Download, Phone, ReceiptText } from "lucide-react"
import { Tooltip, TooltipContent, TooltipTrigger } from "../ui/tooltip"

type BusListType = {
  numberPlate: string
  driver: string
  rootFrom: string
  rootTo: string
}

const BusesData: BusListType[] = [
  {
    numberPlate: "GJ-08-AK-0008",
    driver: "Vivek Jat",
    rootFrom: "Ahmedabad",
    rootTo: "Goa",
  },
  {
    numberPlate: "GJ-18-AK-7573",
    driver: "Tushar Ravat",
    rootFrom: "Surat",
    rootTo: "Amreli",
  },
  {
    numberPlate: "GJ-24-AK-9834",
    driver: "Ketan Bhau",
    rootFrom: "Amreli",
    rootTo: "Surat",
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

          {/* From thi To */}
          <div className="ml-4 flex flex-1 flex-col">
            <p className="flex items-center gap-4 text-muted-foreground">
              {bus.rootFrom} <ArrowRight size={13} /> {bus.rootTo}
            </p>
          </div>

          {/* Actions */}
          <div className="flex gap-2">
            <Tooltip>
              <TooltipTrigger asChild>
                <button className="cursor-pointer rounded-md p-2 hover:bg-background">
                  <ReceiptText size={18} />
                </button>
              </TooltipTrigger>
              <TooltipContent>More Detials</TooltipContent>
            </Tooltip>
            <Tooltip>
              <TooltipTrigger asChild>
                <button className="cursor-pointer rounded-md p-2 hover:bg-background">
                  <Phone size={18} />
                </button>
              </TooltipTrigger>
              <TooltipContent>Call Driver</TooltipContent>
            </Tooltip>
            <Tooltip>
              <TooltipTrigger asChild>
                <button className="cursor-pointer rounded-md p-2 hover:bg-background">
                  <Download size={18} />
                </button>
              </TooltipTrigger>
              <TooltipContent>Download Details</TooltipContent>
            </Tooltip>
          </div>
        </div>
      ))}
    </div>
  )
}

export default BusList
