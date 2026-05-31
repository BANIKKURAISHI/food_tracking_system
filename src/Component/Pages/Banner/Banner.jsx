import { Carousel } from "react-responsive-carousel";

import "react-responsive-carousel/lib/styles/carousel.min.css";

const Banner = () => {
  return (
    <div className="w-7xl mx-auto  mt-5 mb-5">
      <Carousel showThumbs={false} infiniteLoop={true} autoPlay={true} swipeable={true}>
        <div>
          <img
            className="w-full rounded-2xl h-135 "
            src="https://i.ibb.co.com/1Y7Shfxk/India-food-delivery-market-scaled.jpg"
          />
        </div>
        <div>
          <img
            className="w-full rounded-2xl h-135 "
            src="https://i.ibb.co.com/5gwsX1Bq/Online-Food-Delivery-App-Clone.jpg"
          />
        </div>
        <div>
          <img
            className="w-full rounded-2xl h-135 "
            src="https://i.ibb.co.com/yFTp4ZK4/fast-food-ordering-delivery.jpg"
          />
        </div>
        <div>
          <img
            className="w-full rounded-2xl h-135 "
            src="https://i.ibb.co.com/279HynsR/Restaurant-Online-Food-Delivery-1.webp"
          />
        </div>
        <div>
          <img
            className="w-full rounded-2xl h-135 "
            src="https://i.ibb.co.com/21xmcNY2/food-delivery-service-2021-08-28.jpg"
          />
        </div>
        <div>
          <img
            className="w-full rounded-2xl h-135 "
            src="https://i.ibb.co.com/v69JP4mW/6658bf1d1cd3b1779041b19a.webp"
          />
        </div>
      </Carousel>
    </div>
  );
};

export default Banner;
