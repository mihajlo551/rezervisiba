"use server"

import { db } from "@/components/firebase-config/FirebaseConfig";
import { auth } from "@clerk/nextjs/server";
import { doc, updateDoc, deleteDoc } from "firebase/firestore";
import { NextResponse } from "next/server";

export async function PATCH(req, {params}) {
    try {
        const { userId } = auth();

        if (! userId) {
            return new NextResponse("Unauthorized", { status: 401 });
        }

        const { ...updateData } = await req.json();

        const { hotelId } = await params
        

        if (! hotelId || Object.keys(updateData).length === 0) {
            return new NextResponse("Invalid request payload", { status: 400 });
        }

        const docRef = doc(db, 'hotels', hotelId);

        await updateDoc(docRef, {
            ...updateData
        });

        return new NextResponse("Document updated successfully", { status: 200 });

    } catch (error) {
        console.error('Error at /api/hotel PATCH', error);
        return new NextResponse('Internal Server Error', { status: 500 });
    }
}
