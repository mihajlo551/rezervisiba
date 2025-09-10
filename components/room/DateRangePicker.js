"use client"
 
import * as React from "react"
import { addDays, format } from "date-fns"
import { Calendar as CalendarIcon } from "lucide-react"
import { DateRange } from "react-day-picker"
 
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
 
export function DatePickerWithRange({ className, date, setDate, disabledDates }) {
  const handleDateSelection = (value) => {
    if (! value?.from || ! value?.to) {
      setDate(value)
      return
    }

    const selectedFrom = new Date(value.from).getTime()
    const selectedTo = new Date(value.to).getTime()

    const hasDisabledDatesInRange = disabledDates.some((disabledDate) => {
      const disabledTime = new Date(disabledDate).getTime()
      return disabledTime >= selectedFrom && disabledTime <= selectedTo
    })

    if (! hasDisabledDatesInRange) {
      setDate(value)
    } else {
      alert("The selected range contains disabled dates. Please choose another range.")
    }
  }

  return (
    <div className={cn("grid gap-2", className)}>
      <Popover>
        <PopoverTrigger asChild>
          <Button
            id="date"
            variant={"outline"}
            className={cn(
              "w-[300px] justify-start text-left font-normal",
              !date && "text-muted-foreground"
            )}
          >
            <CalendarIcon className="mr-2 h-4 w-4" />
            {date?.from ? (
              date.to ? (
                <>
                  {format(date.from, "LLL dd, y")} - {format(date.to, "LLL dd, y")}
                </>
              ) : (
                format(date.from, "LLL dd, y")
              )
            ) : (
              <span>Pick a date</span>
            )}
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-auto p-0" align="start">
          <Calendar
            initialFocus
            mode="range"
            defaultMonth={date?.from}
            fromDate={new Date()}
            selected={date}
            onSelect={handleDateSelection}
            numberOfMonths={2}
            disabled={disabledDates}
            excludeDisabled
          />
        </PopoverContent>
      </Popover>
    </div>
  )
}