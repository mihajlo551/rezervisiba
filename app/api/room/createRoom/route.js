"use server"

import { db } from "@/components/firebase-config/FirebaseConfig";
import { auth } from "@clerk/nextjs/server";
import { addDoc, collection, doc } from "firebase/firestore";
import { NextResponse } from "next/server";

export async function POST(req){
    try{
     
        const { userId } = auth();

        if (!userId){
           return new NextResponse("Unauthorized", { status: 401});
        }
        
        const { hotelId, values } = await req.json()
        
        const roomsRef = collection(db, 'hotels', hotelId, 'rooms')

        const docRef = await addDoc(roomsRef, values)

        return NextResponse.json({
            id: 'aa'
        })

        
    }catch (error){
        console.log('Error at /rooms POST', error)
        return new NextResponse('Internal Server Error', {status: 500})
    }
}