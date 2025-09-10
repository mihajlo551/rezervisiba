"use server"

import { db } from "@/components/firebase-config/FirebaseConfig";
import { auth } from "@clerk/nextjs/server";
import { doc, updateDoc } from "firebase/firestore";
import { NextResponse } from "next/server";

export async function PATCH(req) {
    try {
        const { userId } = auth();

        if (! userId) {
            return new NextResponse("Unauthorized", { status: 401 });
        }

        // Extract the document ID from the request
        const hotel_id = req.nextUrl.searchParams.get('hotel_id');
        const room_id = req.nextUrl.searchParams.get('room_id');
        
        const { ...updateData } = await req.json();

        if (! room_id) {
            return new NextResponse("Document ID is required", { status: 400 });
        }

        // Reference to the document in Firestore
        const docRef = doc(db, 'hotels', hotel_id, 'rooms', room_id);

        await updateDoc(docRef, {
            ...updateData
        });
        

        return new NextResponse("Document updated successfully", { status: 200 });
    } catch (error) {
        console.error('Error at /api/room UPDATE', error);

        return new NextResponse('Internal Server Error', { status: 500 });
    }
}