import { getHotelById } from "@/app/api/actions/getHotelById";
import { auth } from "@clerk/nextjs/server";
import HotelDetailsClient from "@/components/hotel/HotelDetailsClient";

const HotelDetails =  async ({ params }) => {
    // /getHotelById/params.hotelId

    const hotel = await getHotelById(params.hotelId)
    return (
        <div>

            <HotelDetailsClient  hotel={hotel}/>

        </div>
        
    );
}

export default HotelDetails;