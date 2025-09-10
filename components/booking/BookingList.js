import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
import { format } from "date-fns"

const BookingList = ({bookings}) => {

console.log(bookings[0].hotel.rooms)
    return ( 
        <Table>
            <TableHeader>
                <TableRow>
                    <TableHead>Hotel</TableHead>
                    <TableHead>Soba</TableHead>
                    <TableHead>Od</TableHead>
                    <TableHead>Do</TableHead>
                    <TableHead className="text-right">Cijena</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {bookings.map((booking) => (
                    <TableRow key={booking.id}>
                        <TableCell className="font-medium">{booking.hotel.title}</TableCell>
                        <TableCell>{booking.hotel.rooms.find(room => room.id === booking.roomId)?.title}</TableCell>
                        <TableCell>{format(booking.from, 'd.M.y')}</TableCell>
                        <TableCell>{format(booking.to, 'd.M.y')}</TableCell>
                        <TableCell className="text-right">{booking.price}</TableCell>
                    </TableRow>
                ))}
            </TableBody>
        </Table>
    )
}
 
export default BookingList;