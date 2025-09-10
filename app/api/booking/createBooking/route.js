"use server"

import { db } from "@/components/firebase-config/FirebaseConfig";
import { auth } from "@clerk/nextjs/server";
import { addDoc, collection, doc } from "firebase/firestore";
import { NextResponse } from "next/server";
import { differenceInCalendarDays } from "date-fns";

export async function POST(req){
   try{
     
        const { userId } = auth();

        if (!userId){
           return new NextResponse("Unauthorized", { status: 401});
        }
        
        const { room, date, hotelId } = await req.json() 

            
        const bookingsRef = collection(db, 'hotels', hotelId, 'rooms', room.id, 'bookings')

        const docRef = await addDoc(bookingsRef, {
            userId: userId,
            from: date.from,
            to: date.to,
            price: differenceInCalendarDays(date.to, date.from) * room.roomPrice
        })

        return NextResponse.json({
            id: docRef.id
        })
        
   } catch (error){
       console.log('Error at /rooms POST', error)
       return new NextResponse('Internal Server Error', {status: 500})
   }
}