import { auth } from "@clerk/nextjs/server";
import BookingList from "@/components/booking/BookingList"

const MyBookings = async() => {
    const { userId } = auth()

    const bookingsRequest = await fetch('http://localhost:3000/api/booking/my-bookings?userId=' + userId)
        .catch((e) => {
        })
    const bookings = await bookingsRequest.json()

    if (! bookings.length > 0) {
        return <div>No bookings found!</div>
    }

    return (
        <div>
            <h2 className="text-2x1 font-semibold">Here are your bookings</h2>
            <BookingList bookings = {bookings}/>
        </div>
    );
}

export default MyBookings;