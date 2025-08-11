import { memo, useState, type FC } from "react";
import type { IProduct } from "../../types";
import { CiHeart } from "react-icons/ci";
import { FaHeart } from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";
import { togleWishlist } from "../../lib/product/wishlistSlice";
import type { RootState } from "../../lib";
import { addItem } from "../../lib/product/cartSlike";

interface Props {
  data: IProduct[] | null;
}

const ProductWiet: FC<Props> = ({ data }) => {
  const dispatch = useDispatch();
  const dataSelector = useSelector((state:RootState)=> state.wishlist.data)
  const [, setLike] = useState<number[]>([]);

  
  const toggleLike = (data: IProduct) => {
      setLike((prev) =>
        prev.includes(data.id)
      ? prev.filter((itemId) => itemId !== data.id)
      : [...prev, data.id]
    );
    dispatch(togleWishlist(data));
};

  return (
    <div className="container flex flex-wrap gap-13 mt-[100px]">
      {data?.map((item: IProduct) => (
        <div key={item.id} className=" w-[290px] hover:shadow-sm relative">
          <button
            onClick={() => toggleLike(item)}
            className="absolute text-[30px] right-2 top-2  rounded-[50%] p-1 bg-white"
          >
            {dataSelector.includes(
              item
            ) ? (
              <FaHeart className="text-red-500 text-[24px] m-[3px]" />
            ) : (
              <CiHeart />
            )}
          </button>
          <div className="w-[300px] h-[300px] flex">
            <img className="w-[100%] h-[100%]" src={item.image} alt="" />
          </div>
          <div className="pl-[10px] pt-[20px] flex flex-col gap-4">
            <strong>{item.price} so'm</strong>
            <p>Reyting {item.reyting}</p>
            <p title={item.description} className="line-clamp-1">
              {item.description}
            </p>
            <button onClick={()=> dispatch(addItem(item))}
              className=" p-[5px] rounded-[10px] py-[10px]
                         bg-[#6A22F4] text-white font-bold
                         hover:bg-gray-400 hover:text-black"
            >
              Savega
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default memo(ProductWiet);
