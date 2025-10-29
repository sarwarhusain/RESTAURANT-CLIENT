import { GiShoppingCart } from "react-icons/gi";
import useAuth from "../../hooks/useAuth";
import Swal from "sweetalert2";
import { useLocation, useNavigate } from "react-router-dom";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import useCart from "../../hooks/useCart";

const FoodCard = ({ item }) => {
  const { _id, name, image, price, recipe } = item;
  const { user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const axiosSecure = useAxiosSecure(); //base url use theke ashbe
  const [, refetch] = useCart();
  //cart product
  const handleAddToCart = () => {
    if (user && user.email) {
      //send cart item to the database
      const cartItem = {
        cartId: _id,
        email: user.email,
        name,
        price,
        image,
      };
      //axios
      axiosSecure.post("/carts", cartItem).then((res) => {
        console.log(res.data);
        if (res.data.insertedId) {
          Swal.fire({
            position: "top-end",
            icon: "success",
            title: `${name} added to the cart`,
            showConfirmButton: false,
            timer: 1500,
          });
          refetch();
        }
        //refech  cart to update the  cart items counter
      });
    } else {
      Swal.fire({
        title: "Your are not to Logged In",
        text: "Please login to add to the cart?",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        confirmButtonText: "Yes,Login",
      }).then((result) => {
        if (result.isConfirmed) {
          //send to the user to the log in page
          navigate("/login", { state: { from: location } });
        }
      });
    }
  };

  return (
    <div className="card bg-base-100 md:w-80 md:shadow-accent md:shadow-2xl shadow-2xs  mt-4 ">
      <figure className="px-10 pt-10">
        <img src={image} className="" />
      </figure>
      <p className="bg-slate-600  px-2 text-white absolute right-0 rounded  mt-4 mr-10">
        ${price}
      </p>
      <div className="card-body flex flex-col  items-center">
        <h2 className="card-title">{name}</h2>
        <p>{recipe}</p>
        <div className="card-actions">
          <div>
            <button className="btn bg-gray-300 border-0 border-b-5 border-orange-200">
              Shop Now
            </button>
          </div>
          <button
            onClick={handleAddToCart}
            className=" rounded p-3 ml-4 mr-4 btn bg-gray-300 border-0 border-b-5 border-orange-200"
          >
            <GiShoppingCart></GiShoppingCart>
          </button>
        </div>
      </div>
    </div>
  );
};

export default FoodCard;
