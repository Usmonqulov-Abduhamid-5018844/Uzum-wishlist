import { memo } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../../lib";
import type { ICartProduct } from "../../types";
import { RiDeleteBin6Fill } from "react-icons/ri";
import { decrementAmount, inrementAmount, removeItem } from "../../lib/product/cartSlike";

const Index = () => {
  const dataSelector = useSelector((state: RootState) => state.cart.value);
  const dispatch = useDispatch();
  const total = dataSelector.reduce((sum, item)=> sum + item.price * item.amount, 0)

  return (
    <div className="container mt-[100px]">
      <div className="text-[25px] font-bold flex justify-end mb-4">
        <h1>Jami mahsulotlar narxi: {total.toFixed(2)} so'm</h1>
      </div>
      <div className="grid grid-cols-1 gap-6">
        {dataSelector?.map((item: ICartProduct) => (
          <div
            key={item.id}
            className="border-1 border-amber-200 rounded-lg shadow hover:shadow-lg transition p-4 gap-10 flex relative"
          >
            <div onClick={()=> dispatch(removeItem(item))} className="absolute top-3 right-4 text-[25px] flex items-center gap-4 text-gray-500">
              <RiDeleteBin6Fill/>
              <p>Yo'q qilish</p>
            </div>
            <div className="w-[15%] h-56 flex items-center justify-center">
              <img
                className="w-full h-full object-cover rounded-md"
                src={item.image}
                alt="image"
              />
            </div>

            <div className="mt-4 flex flex-col gap-5 flex-1">
              <strong className="text-lg text-gray-800">{item.price} so'm</strong>
              <p className="text-[20px]"> {item.reyting}</p>
              <p
                title={item.description}
                className="text-gray-600 text-[20px] line-clamp-2"
              >
                {item.description}
              </p>
            </div>

            <div className="mt-4 flex items-center justify-between gap-[12px]">
              <button disabled={item.amount <= 1} onClick={()=> dispatch(decrementAmount(item))} className="px-3 py-1 bg-gray-200 rounded hover:bg-gray-300">
                -
              </button>
              <span className="text-lg font-medium">{item.amount}</span>
              <button disabled={item.amount >= 10} onClick={()=> dispatch(inrementAmount(item))} className="px-3 py-1 bg-gray-200 rounded hover:bg-gray-300">
                +
              </button>
            </div>
              <strong className="absolute bottom-4 right-10 text-[25px]">Jami:  {item.price * item.amount} so'm</strong>
          </div>
        ))}
      </div>
    </div>
  );
};

export default memo(Index);
