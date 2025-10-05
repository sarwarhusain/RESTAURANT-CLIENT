import img from "../../../../images/home/chef-service.jpg";
const Advertise = () => {
  return (
    <div className="image-full mb-10 md:mb-20 lg:mb-40">
      <figure>
        <img src={img} alt="" />
      </figure>
      <div
        className="relative bg-white card-body -mt-30 md:-mt-50 lg:-mt-69 text-center 
      lg:pb-15 mx-5 md:mx-10 lg:mx-30"
      >
        <h2 className="sm:text-lg md:text-xl lg:text-2xl">Bambino</h2>
        <p className="sm:text-lg md:text-xl lg:text-2xl">
          A card component has a figure, a body part,and inside body there are
          title and actions parts
        </p>
      </div>
    </div>
  );
};

export default Advertise;
