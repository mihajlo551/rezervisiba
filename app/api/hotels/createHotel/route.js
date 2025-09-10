"use server";

import { db } from "@/components/firebase-config/FirebaseConfig";
import { auth } from "@clerk/nextjs/server";
import { addDoc, collection } from "firebase/firestore";
import { NextResponse } from "next/server";

export async function POST(req) {
  try {

    const { userId } = auth();

    if (!userId) {

      return new NextResponse("Unauthorized", { status: 401 });
    }

   
    const collectionRef = collection(db, 'hotels');

    let { values } = await req.json();

    
    values = { ...values, userId }; 

    
    const docRef = await addDoc(collectionRef, values);

    
    return NextResponse.json({
      id: docRef.id,
    });
  } catch (error) {
    console.error('Error at /api/hotel POST:', error);
    return new NextResponse('Internal Server Error', { status: 500 });
  }
}