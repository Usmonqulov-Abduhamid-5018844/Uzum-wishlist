import { memo } from "react";
import Logo from "../assets/image-removebg-preview.png";
import { NavLink } from "react-router-dom";
import { CiHeart } from "react-icons/ci";
import { GrShop } from "react-icons/gr";

const Headers = () => {
  return (
    <div className="container">
      <div className="flex items-center justify-between pt-[20px]">
        <div className="w-[300px]">
          <NavLink to={"/"}>
            <img src={Logo} alt="" />
          </NavLink>
        </div>
        <ul className="flex gap-8 pr-[10px]">
          <li className="p-2 hover:bg-[#E5E5FD] rounded-[10px]">
            <NavLink to={"/wishlist"} className="flex items-center gap-4">
              <CiHeart  className="text-[30px]"/>
              <span>Saralangan</span>
            </NavLink>
          </li>
          <li className="p-2 hover:bg-[#E5E5FD] rounded-[10px]">
            <NavLink to={"/cart"} className="flex items-center gap-4">
                <GrShop  className="text-[26px]"/>
             <span>Savat</span>
            </NavLink>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default memo(Headers);
