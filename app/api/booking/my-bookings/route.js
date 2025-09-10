 "use server"

import { NextResponse } from "next/server";
import { db } from "@/components/firebase-config/FirebaseConfig";
import { collection, getDocs, query, where } from 'firebase/firestore';
import { getHotelById } from "../../actions/getHotelById";
import { auth } from "@clerk/nextjs/server";

export async function GET(req){
   try{



        const userId = req.nextUrl.searchParams.get('userId')

        if (! userId) {
            return new NextResponse(JSON.stringify("Unauthorized"), { status: 401 });
        }
        
        // Reference to the hotels collection
        const hotelsRef = collection(db, 'hotels');
        const hotelsSnap = await getDocs(hotelsRef);

        let userBookings = [];

        // Iterate over each hotel
        for (const hotelDoc of hotelsSnap.docs) {
            const hotelId = hotelDoc.id;
            const hotel = await getHotelById(hotelId)

            // Reference to the rooms subcollection for each hotel
            const roomsRef = collection(db, 'hotels', hotelId, 'rooms');
            const roomsSnap = await getDocs(roomsRef);

            // Iterate over each room in the hotel
            for (const roomDoc of roomsSnap.docs) {
                const roomId = roomDoc.id;

                // Reference to the bookings subcollection for each room
                const bookingsRef = collection(db, 'hotels', hotelId, 'rooms', roomId, 'bookings');

                // Query the bookings where userId matches the current user
                const bookingsQuery = query(bookingsRef, where('userId', '==', userId));
                const bookingsSnap = await getDocs(bookingsQuery);

                // Aggregate bookings for the specific user
                bookingsSnap.docs.forEach(bookingDoc => {
                    userBookings.push({
                        id: bookingDoc.id,
                        hotel,
                        roomId,
                        ...bookingDoc.data(),
                    });
                });
            }
        }

        return new NextResponse(JSON.stringify(userBookings), { status: 200, headers: {'Content-Type': 'application/json'} });        
   } catch (error){
       console.log('Error at /rooms POST', error)
       return new NextResponse('Internal Server Error', {status: 500})
   }
}