import Banner from "../Pages/Banner/Banner";
import BannerTalk from "../Pages/Banner/BannerTalk";
import Brands from "../Pages/Banner/Brands";

import Services from "../Pages/Banner/Services";
import Works from "../Pages/Banner/Works";
import Reviews from "../Pages/Review/Reviews";


const Home = () => {
    return (
        <div>
         <Banner></Banner>   
         <BannerTalk></BannerTalk>
         <Works></Works>
         <Brands></Brands>
         <Services></Services>
         <Reviews></Reviews>
        </div>
    );
};

export default Home;