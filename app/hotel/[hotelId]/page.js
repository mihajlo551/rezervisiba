import { getHotelById } from "@/app/api/actions/getHotelById";
import AddHotelForm from "@/components/hotel/AddHotelForm";
import { auth } from "@clerk/nextjs/server";

const Hotel =  async ({ params }) => {
    const hotel = await getHotelById(params.hotelId)
    
    const { userId } = auth()

    if (hotel && hotel.userId !== userId) {
        return <div>Access denied...</div>
    }

    return (
        <div>

            <AddHotelForm  hotel={hotel} params={params} />

        </div>
        
    );
}
export default Hotel;