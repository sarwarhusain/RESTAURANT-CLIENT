import SectionTitle from "../../../Components/SectionTitle/SectionTitle";
import featuredImage from "../../../../images/home/featured.jpg";
import "./Featured.css";
const Featured = () => {
  return (
    <div className="featured_items bg-fixed text-white pt-10 my-20 ">
      <SectionTitle
        subHeading={"Check It Out"}
        heading={"Featured Item"}
      ></SectionTitle>
      <div className="md:flex items-center bg-slate-500 opacity-60 justify-center pb-20 pt-12 px-36">
        <div>
          <img src={featuredImage} alt="" />
        </div>
        <div className="md:ml-10">
          <p><Aug-20-2020></Aug-20-2020></p>
          <p className="uppercase">Where can i get some?</p>
          <p>
            Lorem, ipsum dolor sit amet consectetur adipisicing elit. Tenetur,
            natus, possimus deleniti laudantium minus maxime vel velit
            exercitationem est animi tempore et architecto commodi sapiente iure
            eveniet provident inventore? Nobis quidem possimus natus iusto!
          </p>
          <button className="btn btn-outline border-0 border-b-1 mt-4">
            Order Now!
          </button>
        </div>
      </div>
    </div>
  );
};

export default Featured;
