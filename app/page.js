'use client'

import HotelList from "@/components/hotel/HoteLlist";
import { useEffect, useState } from "react";


export default function Home({searchParams}) {
  const [hotels, setHotels] = useState(null)
  const [isLoading, setLoading] = useState(true)
  let title = searchParams.title

  if (typeof title === 'undefined') {
    title = ''
  }

  useEffect(() => {
    fetch('/api/hotels/getHotels?title=' + title)
      .then((res) => res.json())
      .then((hotels) => {
        setHotels(hotels)
        setLoading(false)
      })
  }, [title])
 
  if (isLoading) return <p>Loading...</p>
  if (!hotels) return <p>No profile data</p>
  if(! hotels.length) return <div>No hotels found</div>
  return (
    <div>
      <HotelList hotels = {hotels}/>
    </div>
  );
}
