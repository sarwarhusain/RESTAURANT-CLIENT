import Banner from "../Banner/Banner";
import Category from "../Category/Category";
import Advertise from "../Advertise/Advertise";
import PopularMenu from "../PopularMenu/PopularMenu";
import Featured from "../Featured/Featured";
import Testimonials from "../Testimonials/Testimonials";
import FoodCard from "../../../Components/FoodCard/FoodCard";
import { Helmet } from "react-helmet-async";

const Home = () => {
  return (
    <div>
      <Helmet>
        <title>Home</title>
      </Helmet>
      <Banner></Banner>
      <Category></Category>
      <Advertise></Advertise>
      <PopularMenu></PopularMenu>
     {/* <FoodCard></FoodCard> */}
      <Featured></Featured>
      <Testimonials />
    </div>
  );
};

export default Home;
