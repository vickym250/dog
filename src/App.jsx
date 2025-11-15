
import AOS from 'aos';
import 'aos/dist/aos.css'; // AOS ka CSS
import { useEffect } from 'react';
import Home from './Page/Home';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import ProductInfo from './Page/ProductInfo';
import SignupPage from './Page/Signup';

export default function App() {
   useEffect(() => {
     AOS.init({
       duration: 1000, // animation duration
       once: true,     // animation only once
     });
   }, []);
 
  let route = createBrowserRouter([
    {
      path:"/",
      element:<Home/>
    },
    {
      path:"/productinfo",
      element:<ProductInfo/>
    },
    {
      path:"/signup",
      element:<SignupPage/>
    },
  ])


  return (
       <RouterProvider router={route}/>
  )
}
