import { useContext } from "react";
import { Link } from "react-router-dom";
import { AuthContext } from "../../../providers/AuthProvider";
import { GiShoppingCart } from "react-icons/gi";
import useCart from "../../../hooks/useCart";

const NavBar = () => {
  const { user, logOut } = useContext(AuthContext);
  const [cart] = useCart();
  const handeLogOut = () => {
    logOut()
      .then(() => {})
      .catch((error) => console.log(error));
  };

  const navOption = (
    <>
      <li>
        <Link to={"/"}>Home</Link>
      </li>
      <li>
        <Link to={"/menu"}>Our Menu</Link>
      </li>
      <li>
        <Link to={"/order/salad"}>Order Food</Link>
      </li>
      <li>
        <Link to={"/secret"}>Secret</Link>
      </li>
    </>
  );

  return (
    <>
      <div className="navbar fixed z-10 bg-neutral-600 opacity-60 container mx-auto ">
        <div className="navbar-start">
          <div className="dropdown">
            <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {" "}
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h8m-8 6h16"
                />{" "}
              </svg>
            </div>
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
            >
              {navOption}
            </ul>
          </div>
          <a className="btn btn-ghost text-xl">Bambino</a>
        </div>
        <div className="navbar-center hidden text-white lg:flex">
          <ul className="menu menu-horizontal  px-1 uppercase">{navOption}</ul>
        </div>
        <div className="navbar-end gap-5">
          <Link to="/">
            {" "}
            <button className="btn">
              <GiShoppingCart className="mr-2" />{" "}
              <div className="badge badge-sm badge-secondary">
                {cart.length}
              </div>
            </button>
          </Link>

          {user ? (
            <>
              {/* <span>{user?.displayName}</span> */}

              <button onClick={handeLogOut} className="btn btn-ghost">
                LogOut
              </button>
            </>
          ) : (
            <>
              <Link to={"/login"}>Login</Link>
            </>
          )}
        </div>
      </div>
    </>
  );
};

export default NavBar;
