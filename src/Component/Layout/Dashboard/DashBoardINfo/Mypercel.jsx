import { useQuery } from "@tanstack/react-query";
import useAuth from "../../../../Hooks/useAuth";
import useAxiosSecure from "../../../Pages/Axios/useAxiosSecure";
import { FiEdit } from "react-icons/fi";
import { MdDeleteForever } from "react-icons/md";
import { HiMiniViewfinderCircle } from "react-icons/hi2";
import Swal from "sweetalert2";
const Mypercel = () => {
    
    const {user}=useAuth()
    const axiosSecure=useAxiosSecure()
    const {data:parcels=[],refetch}=useQuery({
        queryKey:['mypercles',user?.email],
        queryFn:async()=>{
        const res =await axiosSecure.get(`parcels?email=${user.email}`)
        return res.data
        }
    })

const actionDelete=(id)=>{
    Swal.fire({
  title: "Are you sure?",
  text: "You won't be able to revert this!",
  icon: "warning",
  showCancelButton: true,
  confirmButtonColor: "#3085d6",
  cancelButtonColor: "#d33",
  confirmButtonText: "Yes, delete it!"
}).then((result) => {
  if (result.isConfirmed)
axiosSecure.delete(`/parcels/${id}`)
.then(res=>{console.log(res.data)
    if(res.data.deletedCount >0){
        refetch()
Swal.fire({
    title: "Deleted!",
    text: "Your percel has been deleted.",
    icon: "success"
  });
    }
})
    
    
});
}


    return (
        <div>
          <div className="overflow-x-auto">
  <table className="table table-zebra">
    <thead>
      <tr>
        <th>Sender</th>
        <th>Receiver</th>
        <th>Parcel</th>
        <th>Weight</th>
        <th>Price</th>
        <th>Payment</th>
        <th>Delivery</th>
        <th>Action</th>
      </tr>
    </thead>

    <tbody>
      {parcels.map((parcel) => (
        <tr key={parcel._id}>
          <td>{parcel.senderName}</td>
          <td>{parcel.receiverName}</td>
          <td>{parcel.parcelType}</td>
          <td>{parcel.weight} kg</td>
          <td>৳{parcel.totalPrice}</td>

          <td>
            <span
              className={`badge ${
                parcel.paymentStatus === "paid"
                  ? "badge-success"
                  : "badge-warning"
              }`}
            >
              {parcel.paymentStatus || "Unpaid"}
            </span>
          </td>

          <td>{parcel.deliveryType}</td>

          <td className="space-x-2">
            <button className="btn btn-sm btn-info">
              <HiMiniViewfinderCircle />
            </button>
            <button className="btn btn-sm btn-info">
              <FiEdit />
            </button>

            <button
              onClick={()=>{actionDelete(parcel._id)}} 
              className="btn btn-sm btn-error"
            >
             <MdDeleteForever />
            </button>
          </td>
        </tr>
      ))}
    </tbody>
  </table>
</div>
        </div>
    );
};

export default Mypercel;