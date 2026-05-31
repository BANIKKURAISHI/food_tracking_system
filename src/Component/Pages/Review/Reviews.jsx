import { Link} from "react-router";
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/effect-coverflow';
import 'swiper/css/pagination';
import { Autoplay, EffectCoverflow, Pagination } from 'swiper/modules';
import { FaRegEdit } from "react-icons/fa";
import { MdDeleteForever } from "react-icons/md";
import { use, useState } from "react";

const reviewDetails=fetch('/review.json')
.then(res=>res.json())


const Reviews = () => {
    const rew=use(reviewDetails)
    const [reviews,setReviews]=useState(rew)
    
    return (
        <div className="ml-20">
           <Swiper
        loop={true}
        effect={'coverflow'}
        grabCursor={true}
        centeredSlides={true}
        slidesPerView={3}
       autoplay={{
        delay:2000,
        disableOnInteraction:false
       }}
        coverflowEffect={{
        
          rotate: 30,
          stretch: '50%',
          depth: 200,
          modifier: 1,
          scale:.75,
          slideShadows: true,
         
        }}
        pagination={true}
        modules={[Autoplay,EffectCoverflow, Pagination]}
        className="mySwiper"
      >
        {
            reviews?.map(review=><SwiperSlide key={review.id}>
            <div className="p-8 flex flex-col items-center justify-center h-full text-center bg-white">
              <img 
                src={review.user_photoURL} 
                className="w-40 h-40 rounded-full object-cover -mt-5  mb-4 border-2 border-green-500" 
                alt={review.userName} 
              />
              <p className="text-gray-600 italic mb-4">{review.review}</p>
              <div className="space-y-1">
                <h2 className="text-xl font-bold  text-gray-800">{review.userName}</h2>
                <p className="text-sm mt-1 text-gray-500">{review.user_email}</p>
                <p className="text-yellow-500 mt-1 font-semibold">Rating: {review.ratings} ★</p>
                <p className="text-green-600 mt-1 font-medium">Food: {review.parcel_id}</p>
                <small className="text-gray-400 block mt-2">
                  {new Date(review.date).toLocaleDateString()}
                </small>
                <div className="flex flex-row justify-center  mb-10">
            <Link to={`update/${review.id}`}><div className="text-3xl text-blue-500 mr-4 flex flex-row">
               <FaRegEdit />
                </div></Link>    
                <div className="text-4xl text-blue-500 flex flex-row">
                <MdDeleteForever />
                </div>
                </div>
              </div>
            </div>
        </SwiperSlide>)
        }
      
       
      </Swiper>  
        </div>
    );
};

export default Reviews;