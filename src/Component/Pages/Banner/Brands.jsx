import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";

import { Autoplay } from "swiper/modules";

const Brands = () => {
  return (
    <div className="m-20">
      <Swiper
        slidesPerView={4}
        spaceBetween={30}
        centeredSlides={true}
        autoplay={{
          delay: 2000,
          disableOnInteraction: false,
        }}
       
        modules={[Autoplay]}
        className="mySwiper"
      >
        <SwiperSlide>
          <img
            className="h-30 w-52"
            src="https://i.ibb.co.com/VWDj84cZ/download.png"
            alt=""
            srcset=""
          />
        </SwiperSlide>
        <SwiperSlide>
            <img
            className="h-30 w-52"
            src="https://i.ibb.co.com/XfkwXWD9/images.jpg"
            alt=""
            srcset=""
          />
        </SwiperSlide>
        <SwiperSlide>
             <img
            className="h-30 w-52"
            src="https://i.ibb.co.com/fVfYCPtJ/69196f285936ebe7f2cfc003df369d4b.jpg"
            alt=""
            srcset=""
          />
        </SwiperSlide>
        <SwiperSlide>
             <img
            className="h-30 w-52"
            src="https://i.ibb.co.com/C5v3KQs6/images.png"
            alt=""
            srcset=""
          />
        </SwiperSlide>
        <SwiperSlide> <img
            className="h-30 w-52"
            src="https://i.ibb.co.com/21tpK68S/download.png"
            alt=""
            srcset=""
          /></SwiperSlide>
        <SwiperSlide><img
            className="h-30 w-52"
            src="https://i.ibb.co.com/HycnRZW/image.jpg"
            alt=""
            srcset=""
          /></SwiperSlide>
        <SwiperSlide><img
            className="h-30 w-52"
            src="https://i.ibb.co.com/7NXjDg5V/aliexpress.jpg"
            alt=""
            srcset=""
          /></SwiperSlide>
        <SwiperSlide><img
            className="h-30 w-52"
            src="https://i.ibb.co.com/nx71jcB/Pepsi-Logo.jpg"
            alt=""
            srcset=""
          /></SwiperSlide>
        <SwiperSlide><img
            className="h-30 w-52"
            src="https://i.ibb.co.com/qYJ80bvn/world-bank-feature-image.jpg"
            alt=""
            srcset=""
          /></SwiperSlide>
        <SwiperSlide><img
            className="h-30 w-52"
            src="https://i.ibb.co.com/S4QCr3Zg/images.png"
            alt=""
            srcset=""
          /></SwiperSlide>
        <SwiperSlide><img
            className="h-30 w-52"
            src="https://i.ibb.co.com/DcXcJhM/images.jpg"
            alt=""
            srcset=""
          /></SwiperSlide>
        <SwiperSlide><img
            className="h-30 w-52"
            src="https://i.ibb.co.com/JF3SFtfn/Coca-Cola-logo-svg.png"
            alt=""
            srcset=""
          /></SwiperSlide>
        <SwiperSlide><img
            className="h-30 w-52"
            src="https://i.ibb.co.com/tPpsHFFh/images.png"
            alt=""
            srcset=""
          /></SwiperSlide>
      </Swiper>
    </div>
  );
};

export default Brands;
