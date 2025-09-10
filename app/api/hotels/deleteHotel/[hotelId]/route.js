"use server"

import { db } from "@/components/firebase-config/FirebaseConfig";
import { auth } from "@clerk/nextjs/server";
import { doc, deleteDoc } from "firebase/firestore";
import { NextResponse } from "next/server";

export async function DELETE(req, { params }) {
    try {
        const { userId } = auth();

        if (! userId) {
            return new NextResponse("Unauthorized", { status: 401 });
        }

        const { hotelId } = params;

        if (! hotelId) {
            return new NextResponse("Document ID is required", { status: 400 });
        }

        const docRef = doc(db, 'hotels', hotelId);

        
        await deleteDoc(docRef);

        return new NextResponse("Document deleted successfully", { status: 200 });

    } catch (error) {
        console.error('Error at /api/hotel DELETE', error);
        return new NextResponse('Internal Server Error', { status: 500 });
    }
}