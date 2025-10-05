import { Link } from "react-router-dom";
import Cover from "../../../Shared/Cover/Cover";
import MenuItem from "../../../Shared/MenuItem/MenuItem";

const MenuCategory = ({ items, img, title, description }) => {
  return (
    <div className="pt-8">
      {title && (
        <Cover img={img} title={title} description={description}></Cover>
      )}

      <div className="grid md:grid-cols-2 gap-10 mt-16 ">
        {items.map((item) => (
          <MenuItem key={item._id} item={item}></MenuItem>
        ))}
      </div>
      <Link to={`/order/${title}`}>
        <div className="items-center text-center">
          <button className="btn bg-gray-300 border-0 border-b-5">
            Order Now!
          </button>
        </div>
      </Link>
    </div>
  );
};
export default MenuCategory;
