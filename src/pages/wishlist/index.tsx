import { memo } from 'react';
import { useSelector } from 'react-redux';
import type { RootState } from '../../lib';
import Product_wiet from '../../components/product-wiev/product_wiet';

const Index = () => {
  const wishlist = useSelector((state:RootState)=> state.wishlist.data)
  return (
    <div className="container">
      <Product_wiet data={wishlist}/>
    </div>
  );
};

export default memo(Index);