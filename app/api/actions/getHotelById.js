import { db } from "@/components/firebase-config/FirebaseConfig";
import { doc, getDoc, getDocs, collection } from 'firebase/firestore';

export const getHotelById = async (hotelId) => {
    try {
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

        return hotelData;
    } catch (error) {
        throw new Error(`Failed to get hotel: ${error.message}`);
    }
};