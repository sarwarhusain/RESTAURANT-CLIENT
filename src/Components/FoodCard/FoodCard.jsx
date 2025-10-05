
const FoodCard = ({ item }) => {
  const { name, image, price, recipe } = item;

  return (
    <div className="card bg-base-100 md:w-80 md:shadow-accent md:shadow-2xl shadow-2xs  mt-4 ">
      <figure className="px-10 pt-10">
        <img src={image} className="" />
      </figure>
      <p className="bg-slate-900 px-2 text-white absolute right-0  mt-4 mr-10">
        ${price}
      </p>
      <div className="card-body flex flex-col  items-center">
        <h2 className="card-title">{name}</h2>
        <p>{recipe}</p>
        <div className="card-actions">
          <button className="btn bg-gray-300 border-0 border-b-5 border-orange-200">
            Add To Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default FoodCard;
