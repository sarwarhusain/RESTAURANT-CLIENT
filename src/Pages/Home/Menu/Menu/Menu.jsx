import menuImg from "../../../../../images/menu/banner3.jpg";
import dessertsImg from "../../../../../images/menu/salad-bg.jpg";
import pizzaImg from "../../../../../images/menu/pizza-bg.jpg";
import saladImg from "../../../../../images/menu/salad-bg.jpg";
import soupImg from "../../../../../images/menu/soup-bg.jpg";
import Cover from "../../../Shared/Cover/Cover";
import useMenu from "../../../../hooks/useMenu";
import SectionTitle from "../../../../Components/SectionTitle/SectionTitle";
import MenuCategory from "../MenuCategory/MenuCategory";
import { Helmet } from "react-helmet-async";

const Menu = () => {
  const [menu] = useMenu();
  const desserts = menu.filter((item) => item.category === "desserts");
  const salad = menu.filter((item) => item.category === "salad");
  const pizza = menu.filter((item) => item.category === "pizza");
  const soup = menu.filter((item) => item.category === "soup");
  const offered = menu.filter((item) => item.category === "offered");
  return (
    <div className="">
      <Helmet>
        <title>Bambino | Menu</title>
      </Helmet>
      <Cover
        img={menuImg}
        title={"our menu"}
        description={"Would You Like This Try This"}
      ></Cover>
 
      {/* Main Covered */}
      <SectionTitle
        subHeading={"Don't Miss"}
        heading={"Today Is Offered"}
      ></SectionTitle>
      {/* offered */}
      <MenuCategory items={offered}></MenuCategory>
      {/* Desserts */}
      <MenuCategory
        items={desserts}
        title={"desserts"}
        img={dessertsImg}
        description={
          "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Ipsum, blanditiis!"
        }
      ></MenuCategory>
      {/* Pizza */}
      <MenuCategory
        items={pizza}
        title={"pizza"}
        img={pizzaImg}
        description={
          "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Ipsum, blanditiis!"
        }
      ></MenuCategory>
      {/* salad */}
      <MenuCategory
        items={salad}
        title={"salad"}
        img={saladImg}
        description={
          "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Ipsum, blanditiis!"
        }
      ></MenuCategory>
      {/* Soup */}
      <MenuCategory
        items={soup}
        title={"soup"}
        img={soupImg}
        description={
          "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Ipsum, blanditiis!"
        }
      ></MenuCategory>
    </div>
  );
};

export default Menu;
