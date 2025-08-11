import { memo } from 'react';
import { useRoutes } from 'react-router-dom';
import Home from './pages/home';
import Card from './pages/card';
import Wishlist from './pages/wishlist';
import Headers from './components/headers';

const App = () => {
  return (
    <div>
      <Headers/>
      {
        useRoutes([
          {path: "/", element: <Home/>},
          {path:"/cart", element: <Card/>},
          {path:"/wishlist", element: <Wishlist/>},
        ])
      }
     
    </div>
  );
};

export default memo(App);