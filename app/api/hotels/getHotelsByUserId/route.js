'use server'

import { db } from "@/components/firebase-config/FirebaseConfig";
import { collection, getDocs, query, where } from "firebase/firestore";
import { NextResponse } from "next/server";

export async function GET(req) {
    try {
        const userId = req.nextUrl.searchParams.get('userId')

        const collectionRef = collection(db, 'hotels');
        const q = query(
            collectionRef, 
            where("userId", "==", userId)
          );
        const querySnapshot = await getDocs(q);

        const hotels = [];
        querySnapshot.forEach((doc) => {
            hotels.push({
                id: doc.id,
                ...doc.data()
            });
        });

        return new NextResponse(JSON.stringify(hotels), { status: 200, headers: {'Content-Type': 'application/json'} });
        
    } catch (error) {
        console.error('Error fetching hotels:', error);
        return new NextResponse('Internal Server Error', { status: 500 });
    }
}