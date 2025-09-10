"use server"

import { db } from "@/components/firebase-config/FirebaseConfig";
import { auth } from "@clerk/nextjs/server";
import { doc, updateDoc, deleteDoc } from "firebase/firestore";
import { NextResponse } from "next/server";

export async function GET(req, {params}) {
    try {
        const { userId } = auth();

        if (! userId) {
            return new NextResponse("Unauthorized", { status: 401 });
        }

        const { hotelId } = await params

        if (! hotelId) {
            return new NextResponse("No hotel id", { status: 400 });
        }


        const hotelRef = doc(db, 'hotels', hotelId);
        const hotelSnap = await getDoc(hotelRef);

        if (! hotelSnap.exists()) return null;

        let hotelData = hotelSnap.data();
        hotelData.rooms = [];

        const roomsRef = collection(db, 'hotels', hotelId, 'rooms');
        const roomsSnap = await getDocs(roomsRef);

        // Use map and await Promise.all to wait for all room bookings to be fetched
        const roomPromises = roomsSnap.docs.map(async (roomDoc) => {
            const bookingsRef = collection(db, 'hotels', hotelId, 'rooms', roomDoc.id, 'bookings');
            const bookingsSnap = await getDocs(bookingsRef);

            const bookings = bookingsSnap.docs.map(bookingDoc => ({
                id: bookingDoc.id,
                ...bookingDoc.data(),
            }));

            return {
                id: roomDoc.id,
                ...roomDoc.data(),
                bookings: bookings // Attach bookings to room
            };
        });

        hotelData.rooms = await Promise.all(roomPromises);

        hotelData.id = hotelId;
       
        return new NextResponse(JSON.stringify(hotelData), { status: 200, headers: {'Content-Type': 'application/json'} });

    } catch (error) {
        console.error('Error at /api/hotel PATCH', error);
        return new NextResponse('Internal Server Error', { status: 500 });
    }
}
