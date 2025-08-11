import { memo } from 'react';
import Product_wiet from '../../components/product-wiev/product_wiet';
import {DATA} from "../../static/index"

const Index = () => {
  return (
    <div className="container">
      <Product_wiet data={DATA}/>
    </div>
  );
};

export default memo(Index);