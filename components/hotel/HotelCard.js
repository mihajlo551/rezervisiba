'use client'

import { cn } from "@/lib/utils";
import { Dumbbell, MapPin, Waves } from "lucide-react";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import AmenityItem from "../AmenityItem";
import { Button } from "../ui/button";
import { FaSwimmer } from "react-icons/fa";


const HotelCard = ({ hotel }) => {

    const pathname = usePathname()
    const isMyHotels = pathname.includes('my-hotels')
    const router = useRouter()
    
    
    
    return (
        <div
          onClick={() => !isMyHotels && router.push(`/hotel-details/${hotel.id}`)}
          className={cn(
            'col-span-1 cursor-pointer transition hover:scale-105',
            isMyHotels && 'cursor-default'
          )}
        >
          <div className="flex flex-col bg-background/50 border border-primary/10 rounded-lg overflow-hidden">
            {/* Slika gore */}
            <div className="relative w-full h-[210px]">
              <Image
                fill
                src={hotel.image}
                alt={hotel.title}
                className="object-cover"
              />
            </div>
      
            {/* Info ispod slike */}
            <div className="flex flex-col bg-background justify-between gap-1 p-3 text-sm">
              <h3 className="font-semibold">{hotel.title}</h3>
              <div className="text-primary/90">
                {hotel.description.substring(0, 45)}...
              </div>
              <div className="text-primary/90 flex flex-wrap gap-2">
                <AmenityItem>
                  <MapPin className="w-4 h-4 s-4" />
                  {hotel.city}
                </AmenityItem>
                {hotel.swimmingPool && (
                  <AmenityItem>
                    <FaSwimmer size={18} /> Pool
                  </AmenityItem>
                )}
                {hotel.gym && (
                  <AmenityItem>
                    <Dumbbell className="w-4 h-4" />
                    Gym
                  </AmenityItem>
                )}
              </div>
      
              {isMyHotels && (
                <div className="flex justify-end mt-2">
                  <Button onClick={() => router.push(`/hotel/${hotel.id}`)} variant="outline">
                    Edit
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>
      );
}
    
export default HotelCard;