import HotelList from "@/components/hotel/HoteLlist";
import { auth } from "@clerk/nextjs/server";

const MyHotels = async() => {
    const { userId } = auth()
    const hotelsRequest = await fetch('http://localhost:3000/api/hotels/getHotelsByUserId?userId=' + userId)
    const hotels = await hotelsRequest.json()

    if (! hotels.length > 0) {
        return <div>No hotels found!</div>
    }

    return (<div>
        <h2 className="text-2x1 font-semibold">Here are your properties</h2>
        <HotelList hotels = {hotels}/>
    </div>);
}

export default MyHotels;