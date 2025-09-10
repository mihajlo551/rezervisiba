'use client'

import { Separator } from "@radix-ui/react-dropdown-menu";
import { differenceInCalendarDays, eachDayOfInterval } from "date-fns";
import { AirVent, Bath, Bed, BedDouble, Castle, Home, Loader2, MountainSnow, Pencil, Ship, Trash, Trees, Tv, Users, UtensilsCrossed, VolumeX, Wand2, Wifi } from "lucide-react";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from 'react';
import AmenityItem from "../AmenityItem";
import { Button } from "../ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "../ui/card";
import { Checkbox } from "../ui/checkbox";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '../ui/dialog';
import { useToast } from "../ui/use-toast";
import AddRoomForm from "./AddRoomForm";
import { DatePickerWithRange } from "./DateRangePicker";
import axios from "axios";
import { useAuth } from "@clerk/nextjs";



const RoomCard = ({hotel, room})=> {
    // console.log(hotel, room)

    const [isLoading, setIsLoading] = useState()
    const [bookingIsLoading, setBookingIsLoading] = useState(false)
    const [open, setOpen] = useState(false)
    const [date, setDate] = useState(null)
    const [totalPrice, setTotalPrice] = useState(room.roomPrice)
    const [includesBreakFast, setIncludeBreakFast] = useState(false)
    const [days, setDays] = useState(1)
    const [error, setError] = useState('')
    const pathname = usePathname()
    const router = useRouter()
    const {toast} = useToast()
    const {userId} = useAuth()
    const isHotelDetailsPage = pathname.includes('hotel-details')

    useEffect(() => {

       if(date && date.from && date.to ){

            const dayCount = differenceInCalendarDays(
                date.to,
                date.from
            )

            setDays(dayCount)

            if(dayCount && room.roomPrice){
                if(includesBreakFast && room.breakFastPrice){
                  setTotalPrice((dayCount * room.roomPrice) + (dayCount * room.breakFastPrice))
                }else{
                    setTotalPrice(dayCount * room.roomPrice)
                }
            } else {
                setTotalPrice(room.roomPrice)
            }
        }
    }, [date, room.roomPrice, includesBreakFast])

    const disabledDates = useMemo(() => {

        let dates = []

        room.bookings.map(booking => {
            const range = eachDayOfInterval({
                start: new Date(booking.from),
                end: new Date (booking.to)
            })

            range.map(day => {
                dates = [...dates, day]
            })
        })

        return dates

    }, [room])
    const handleDialogueOpen = () => {
        setOpen (prev => !prev)
    }

    const handleRoomDelete = (room) => {
        setIsLoading(true)
        const imageKey = room.image.substring(room.image.lastIndexOf('/'+ 1))

        axios.post('/api/uploadthing/delete', {imageKey})
            .then(() =>{axios.delete(`/api/room/deleteRoom?hotel_id=${hotel.id}&room_id=${room.id}`).then(() => {

            router.refresh()
            toast({
                variant:'success',
                description: 'Room Deleted!'
            })
            setIsLoading(false)
        }). catch(() => {
            setIsLoading(false)
            toast({
                variant: 'destructive',
                description: 'Something went wrong'
            })
        })
        }).catch(() => {
            setIsLoading(false)
            toast({
                variant: 'destructive',
                description: 'Something went wrong'
            })
        })
    }

    const handleBookRoom = (room) => {
        if (!userId) return toast({
            variant: 'destructive',
            description: 'Oops! Make sure you are logged in. '
        })

        if  (! date ) {
            setError('You must pick a date*')

            return;

        }

        setError ('')
        axios.post('/api/booking/createBooking', { 
                room: room, 
                date: date,
                hotelId: hotel.id
            })
            .then((res) => {
                toast({
                    variant: 'success',
                    description: 'Room booked!'
                });
                console.log(res)
                // router.refresh()
                setIsLoading(false)
                // handleDialogueOpen()
                router.push("/my-bookings")
                
            })
            .catch((err) => {
                console.error(err);
                toast({
                    variant: 'destructive',
                    description: 'Something went wrong!'
                });
            })
            .finally(() => {
                setIsLoading(false);
            });
    }

    return ( <Card>
        <CardHeader>
            <CardTitle>{room.title}</CardTitle>
            <CardDescription>{room.description}</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
            <div className="aspect-square overflow-hidden relative h-[200 px] rounded-lg">

                <Image fill src={room.image} alt={room.title} className="object-cover"/>
            </div>
            <div className="grid grid-cols-2 gap-4 content-start text-sm">
                <AmenityItem><Bed className="h-4 w-4"/>{room.bedCount} Bed{'(s)'}</AmenityItem>
                <AmenityItem><Users className="h-4 w-4"/>{room.guestCount} Guest{'(s)'}</AmenityItem>
                <AmenityItem><Bath className="h-4 w-4"/>{room.bathroomCount} Bathroom{'(s)'}</AmenityItem>
                {!!room.kingBed  && <AmenityItem><BedDouble className="h-4 w-4"/>{room.kingBed} King Bed {'(s)'} </AmenityItem>}
                {!!room.queenBed && <AmenityItem><Bed className="h-4 w-4"/>{room.queenBed} Queen Bed{'(0)'}</AmenityItem>}
                {room.roomService && <AmenityItem><UtensilsCrossed className="h-4 w-4"/>Room Services</AmenityItem>}
                {room.TV && <AmenityItem><Tv className="h-4 w-4" />TV</AmenityItem>}
                {room.balcony && <AmenityItem><Home className="h-4 w-4" />Balcony</AmenityItem>}
                {room.freeWifi && <AmenityItem><Wifi className="h-4 w-4" />Free WiFi</AmenityItem>}
                {room.cityView && <AmenityItem><Castle className="h-4 w-4" />City View</AmenityItem>}
                {room.oceanView && <AmenityItem><Ship className="h-4 w-4" />Ocean View</AmenityItem>}
                {room.forestView && <AmenityItem><Trees className="h-4 w-4" />Forest View</AmenityItem>}
                {room.mountainView && <AmenityItem><MountainSnow className="h-4 w-4" />Mpountain View</AmenityItem>}
                {room.airCondition && <AmenityItem><AirVent className="h-4 w-4" />Air Condition</AmenityItem>}
                {room.soundProofed && <AmenityItem><VolumeX className="h-4 w-4" />Sound Proofed</AmenityItem>}    
            </div>
            <Separator/>
            <div className="flex gap-4 justify-between">
                <div>Room Price: <span className="font-bold">${room.roomPrice}</span><span className="text-xs"> /24hrs </span></div>
                {!!room.breakFastPrice && <div>BreakFast Price: <span className="font-bold">${room.breakFastPrice}</span></div>}
            </div>
            <Separator/>
        </CardContent>
        <CardFooter>
        {
                isHotelDetailsPage ? <div className="flex flex-col gap-6">
                    <div>
                        <div className="mb-2">Select days that you will spend in this room</div>
                        <DatePickerWithRange 
                        
                        date = {date} setDate = {setDate} disabledDates = {disabledDates}
                       
                        />
                        {error.length ? (
                            <div>{error}</div>
                        ) : null}
                    </div>
                    {
                        room.breakFastPrice > 0 && <div>

                            <div className="mb-2">Do you want to be served brakfast each day</div>
                            <div className="flex items-center space-x-2">
                                <Checkbox id="breakFast" onCheckedChange={(value) => setIncludeBreakFast(!!value)}/>
                                <label htmlFor="breakFast" className="text-sm">Include BreakFast</label>
                            </div>
                        </div>
                    }
                    <div>Total Price: <span className="font-bold">${totalPrice}</span> for <span className="font-bold">{days} Days</span></div>
                    <Button onClick={() => handleBookRoom (room)} disabled={bookingIsLoading} type='button'>
                        {bookingIsLoading ? <Loader2 className="mr-2 h-4 w-4"/> : <Wand2 className="mr-2 h-4 w-4"/>}
                        {bookingIsLoading ? 'Loading...' : 'Book Room'}
                    </Button>

                    </div> : <div className="flex w-full justify-between">

                <Button disabled={isLoading} type="button" variant="ghost" onClick={() => handleRoomDelete(room)}>
                    {isLoading ? <><Loader2 className="mr-2 h-4 w-4"/> Deleting... </> : <><Trash className="mr-2 h-4 w-4"/> Delete </>}
                </Button>
                <Dialog open={open} onOpenChange={setOpen}>
                    <DialogTrigger>
                                <Button type='button' variant='outline' className='max-w-[150px]'>
                                    <Pencil className='mr-2 h-4 w-4'/> Update Room
                                </Button>
                            </DialogTrigger>
                            <DialogContent className='max-w-[900px] w-[90%]'>
                                <DialogHeader className='px-2'>
                                    <DialogTitle>Update Room</DialogTitle>
                                    <DialogDescription>
                                        Make changes to this room.
                                    </DialogDescription>
                                </DialogHeader>
                                <AddRoomForm hotel={hotel} room={room} handleDialogueOpen={handleDialogueOpen} />
                        </DialogContent>
                    </Dialog>
                </div>
            }
        </CardFooter>
    </Card> );
}
 
export default RoomCard;