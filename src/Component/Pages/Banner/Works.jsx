import { CiDeliveryTruck } from "react-icons/ci";
import { FaCcAmazonPay } from "react-icons/fa6";
import { MdHub } from "react-icons/md";
import { IoTimeOutline } from "react-icons/io5";
const Works = () => {
    return (
        <div>
            
          <h1 className="text-4xl mx-16  font-bold mb-8">How It Works</h1>
          <div className="grid grid-cols-4 ml-14 mb-8">
            <div className="border-2 border-black rounded-2xl shadow-2xl p-5 w-72">
                <p className="text-6xl "><CiDeliveryTruck /></p>
                <h1 className="text-2xl mt-2 font-medium">Booking Pick & Drop</h1>
                <p className="mt-3">Booking Pick & Drop is a transport service that allows customers to book rides for convenient pickup and drop-off at their desired locations.</p>
            </div>
            <div className="border-2 border-black rounded-2xl shadow-2xl p-5 w-72">
                <p className="text-6xl "><FaCcAmazonPay /></p>
                <h1 className="text-2xl mt-2 font-medium">Cash On Delivery</h1>
                <p className="mt-3">Cash On Delivery is a payment service that allows customers to pay for products at the time of delivery, ensuring a safe and convenient shopping experience.</p>
            </div>
            <div className="border-2 border-black rounded-2xl shadow-2xl p-5 w-72">
                <p className="text-6xl "><MdHub /></p>
                <h1 className="text-2xl mt-2 font-medium">Delivery Hub</h1>
                <p className="mt-3">Delivery Hub is a logistics service that manages product collection, packaging, and fast delivery to ensure efficient and reliable customer service.</p>
            </div>
            <div className="border-2 border-black rounded-2xl shadow-2xl p-5 w-72">
                <p className="text-6xl "><IoTimeOutline /></p>
                <h1 className="text-2xl mt-2 font-medium">24/7</h1>
                <p className="mt-3">Support provides customers with continuous assistance at any time of the day, ensuring quick responses and reliable service whenever needed.</p>
            </div>
          </div> 
        </div>
    );
};

export default Works;