import { useState } from "react"
import { Input } from "../ui/input"
import { ButtonGroup } from "../ui/button-group"
import { Button } from "../ui/button"
import { cn } from "@/lib/utils"
import { formatPlate } from "@/func/funcBusSearchInput"
import BusList from "./BusList"

const RunningBuses = () => {
  const [plate, setPlate] = useState("")

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPlate(formatPlate(e.target.value))
  }

  return (
    <div className="mt-10 rounded-md bg-background p-5">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <h2 className="text-2xl font-bold">Today Buses</h2>

        <ButtonGroup className="w-full md:w-[40%]">
          <Input
            value={plate}
            onChange={handleChange}
            placeholder="GJ-01-AK-1234"
            maxLength={13}
            className={cn("h-10 rounded-r-none tracking-widest")}
          />
          <Button variant="outline" className="h-10 rounded-l-none">
            Search
          </Button>
        </ButtonGroup>
      </div>

      <div className="my-5">
        <BusList />
      </div>
    </div>
  )
}

export default RunningBuses
