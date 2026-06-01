import axios from "axios";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useLoaderData } from "react-router";
import Swal from "sweetalert2";
import useAxiosSecure from "../Axios/useAxiosSecure";

const SendParcel = () => {
  const servicesCenters = useLoaderData();
  
  const {
    register,
    watch,
    setValue,
    control,
    handleSubmit,
  } = useForm();

  

  const axiosSecure=useAxiosSecure()


  // !firstly select Region
  const regionsDuplicate = servicesCenters.map((c) => c.region);
  const regions = [...new Set(regionsDuplicate)];

  // !secondly select Region by district
  const regionBYDistrict = (region) => {
    const regionalDistrict = servicesCenters.filter((d) => d.region === region);
    const districts = regionalDistrict.map((d) => d.district);
    return districts;
  };

  const percelType = watch("percelType");
  const weight = Number(watch("weight")) || 0;
  const senderDistrict = watch("senderRegion");
  const receverDistrict = watch("receverRegion");
  const senderDistrictName = watch("senderDistrictName");
  const receverDistrictName = watch("receverDistrictName");
  const isDocument = percelType === "document";
  const isSameCity = senderDistrictName === receverDistrictName;

  let cost = 0;
  if (isDocument) {
    cost = isSameCity ? 75 : 100;
  } else {
    if (weight < 20) {
      cost = isSameCity ? 100 : 125;
    } else {
      cost = isSameCity
        ? 100 + (weight - 20) * 20
        : 100 + (weight - 20) * 20 + 40;
    }
  }

  const deliveryType = watch("deliveryType");
  const couponCode = watch("couponCode");

  
  const deliveryCharge =
    deliveryType === "normal"
      ? 0
      : deliveryType === "Regular Delivery"
        ? cost
        : deliveryType === "Express Delivery"
          ? cost + 100
          : cost;

          

  let discount = 0;
  if (couponCode === "SAVE10") {
    discount = deliveryCharge * 0.1;
  } else if (couponCode === "SAVE50") {
    discount = 50;
  }
  
  const total = deliveryCharge - discount;
  useEffect(() => {
    setValue("totalPrice", total);
    setValue("discount", discount);
    setValue("deliveryCharge", deliveryCharge);
  }, [total, setValue,discount,deliveryCharge]);

  const percelButton = (data) => {
  Swal.fire({
  title: "Are you sure?",
  text: "Do you want to confirm this delivery order?",
  icon: "warning",
  showCancelButton: true,
  confirmButtonColor: "#3085d6",
  cancelButtonColor: "#d33",
  confirmButtonText: "confirmed!"
}).then((result) => {
  if (result.isConfirmed)
    axiosSecure.post('/parcels',data)
  .then(
  res=>{
    console.log(res.data)
  }
  ).catch(
 error=>console.log(error)
  )
   Swal.fire({
    title: "Thank You!",
    text: "Your order has been placed accepted.",
    icon: "success"
  });
});
    
  };

  return (
    <div>
      <div className="min-h-screen bg-gradient-to-br from-slate-100 via-white to-slate-200 flex items-center justify-center p-6">
        <div className="w-full max-w-5xl bg-white/80 backdrop-blur-xl shadow-2xl rounded-3xl overflow-hidden border border-gray-200">
          {/* Header */}
          <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-6 text-white text-center">
            <h2 className="text-3xl font-bold">Send Your Parcel</h2>
            <p className="text-sm opacity-90 mt-1">
              Fast, Secure & Reliable Delivery Service
            </p>
          </div>

          {/* FORM START */}
          <form
            onSubmit={handleSubmit(percelButton)}
            className="p-8 space-y-10"
          >
            <label className="label ml-3">
              <input
                {...register("percelType", { required: true })}
                type="radio"
                value="document"
                className="radio"
              ></input>
              Document
            </label>
            <label className="label ml-5">
              <input
                {...register("percelType", { required: true })}
                type="radio"
                value="non-document"
                className="radio"
              ></input>
              Non-Document
            </label>

            {/* Sender & Receiver */}
            <div className="grid md:grid-cols-2 gap-8">
              {/* Sender */}
              <div className="bg-gray-50 p-6 rounded-2xl border">
                <h3 className="text-lg font-semibold mb-4 text-blue-600">
                  Sender Info
                </h3>

                <input
                  name="senderName"
                  {...register("senderName", { required: true })}
                  className="input input-bordered w-full mb-3"
                  placeholder="Sender Name"
                 
                />
                <input
                  name="senderPhone"
                  {...register("senderPhone", { required: true })}
                  className="input input-bordered w-full mb-3"
                  placeholder="Phone Number"
                />
                <input
                  name="senderEmail"
                  {...register("senderEmail", { required: true })}
                  className="input input-bordered w-full mb-3"
                  placeholder="Sender Email Number"
                />
                <select
                  {...register("senderRegion", { required: true })}
                  defaultValue="Pick a Sender Region"
                  className="select appearance-none w-full mb-3"
                >
                  <option disabled={true}>Pick a Sender Region</option>

                  {regions.map((region, i) => (
                    <option key={i}>{region}</option>
                  ))}
                </select>
                {/* !!! Select by district */}
                <select
                  {...register("senderDistrictName", { required: true })}
                  defaultValue="Pick a Sender District"
                  className="select appearance-none w-full mb-3"
                >
                  <option disabled={true}>Pick a Sender District</option>

                  {regionBYDistrict(senderDistrict).map((region, i) => (
                    <option key={i}>{region}</option>
                  ))}
                </select>

                <textarea
                  name="pickupAddress"
                  {...register("pickupAddress", { required: true })}
                  className="textarea textarea-bordered w-full mb-3"
                  placeholder="Pickup Address"
                ></textarea>
                <textarea
                  name="pickupInstructions"
                  {...register("pickupInstructions")}
                  className="textarea textarea-bordered w-full"
                  placeholder="Pickup Instructions (Optional)"
                ></textarea>
              </div>

              {/* Receiver */}
              <div className="bg-gray-50 p-6 rounded-2xl border">
                <h3 className="text-lg font-semibold mb-4 text-indigo-600">
                  Receiver Info
                </h3>

                <input
                  name="receiverName"
                  {...register("receiverName", { required: true })}
                  className="input input-bordered w-full mb-3"
                  placeholder="Receiver Name"
                />
                <input
                  name="receiverPhone"
                  {...register("receiverPhone", { required: true })}
                  className="input input-bordered w-full mb-3"
                  placeholder="Phone Number"
                />
                <input
                  name="receiverEmail"
                  {...register("receiverEmail", { required: true })}
                  className="input input-bordered w-full mb-3"
                  placeholder="Receiver Email Number"
                />

                {/* Recevier Regions */}
                <select
                  {...register("receverRegion", { required: true })}
                  defaultValue="Pick a Recever Region"
                  className="select appearance-none w-full mb-3"
                >
                  <option disabled={true}>Pick a Recever Region</option>

                  {regions.map((region, i) => (
                    <option key={i}>{region}</option>
                  ))}
                </select>

                {/* Recever districts */}
                {/* !!! Select by district */}
                <select
                  {...register("receverDistrictName", { required: true })}
                  defaultValue="Pick a Recever District"
                  className="select appearance-none w-full mb-3"
                >
                  <option disabled={true}>Pick a Recever District</option>

                  {regionBYDistrict(receverDistrict).map((region, i) => (
                    <option key={i}>{region}</option>
                  ))}
                </select>

                <textarea
                  name="deliveryAddress"
                  {...register("deliveryAddress", { required: true })}
                  className="textarea textarea-bordered w-full mb-3"
                  placeholder="Delivery Address"
                ></textarea>
                <textarea
                  name="deliveryInstructions"
                  {...register("deliveryInstructions")}
                  className="textarea textarea-bordered w-full"
                  placeholder="Delivery Instructions (Optional)"
                ></textarea>
              </div>
            </div>

            {/* Parcel Details */}
            <div className="bg-gray-50 p-6 rounded-2xl border">
              <h3 className="text-lg font-semibold mb-4">Parcel Details</h3>

              <div className="grid md:grid-cols-3 gap-4">
                <input
                  name="parcelName"
                  {...register("parcelType", { required: true })}
                  className="input input-bordered"
                  placeholder="Parcel Name"
                />
                <input
                  name="weight"
                  {...register("weight")}
                  className="input input-bordered"
                  placeholder="Weight (kg)"
                />
                <input
                  name="parcelValue"
                  {...register("parcelValue")}
                  className="input input-bordered"
                  placeholder="Parcel Value (Optional)"
                />
              </div>

              <div className="mt-4">
                <select
                  name="deliveryType"
                  {...register("deliveryType", { required: true })}
                  className="select select-bordered w-full"
                >
                  {" "}
                  <option value="normal">Select a type </option>
                  <option value="Regular Delivery">Regular Delivery</option>
                  <option value="Express Delivery">Express Delivery</option>
                </select>
              </div>

              <textarea
                name="description"
                {...register("description")}
                className="textarea textarea-bordered w-full mt-4"
                placeholder="Parcel Description (Optional)"
              ></textarea>
            </div>

            {/* Pricing */}
            <div className="bg-gray-50 p-6 rounded-2xl border">
              <h3 className="text-lg font-semibold mb-4">Pricing & Offer</h3>

              <div className="grid md:grid-cols-3 gap-4">
                <input type="hidden" {...register("totalPrice")} />
                <input
                  type="hidden"
                  {...register("deliveryCharge")}
                />

                <input
                  name="deliveryCharge"
                  value={deliveryCharge}
                  className="input input-bordered"
                  readOnly
                />
                <input
                  name="couponCode"
                  {...register("couponCode")}
                
                  className="input input-bordered"
                  placeholder="Coupon Code (Optional)"
                />

                {/*! Discount amount  */}
               
                <input type="hidden" {...register("discount")} />
                <input
                  value={discount}
                  readOnly
                  className="input input-bordered"
                />
              </div>

              <div className="mt-4 p-4 bg-white rounded-xl border flex justify-between text-sm">
                <span>Total Estimate </span>
                <span className="font-bold text-blue-600">৳ {total}</span>
              </div>
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="w-full py-3 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold text-lg hover:scale-[1.02] transition"
            >
              Send Parcel
            </button>
          </form>
          {/* FORM END */}
        </div>
      </div>
    </div>
  );
};

export default SendParcel;
