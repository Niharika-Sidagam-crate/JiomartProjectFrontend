import { Routes, Route } from "react-router-dom";
import { HomePage } from "../pages";

import { ProductDetails } from "../pages/ProductDetails";

import { SearchResults } from "../pages/SearchResults";

import { Signin } from "../pages/Signin";
import { LoginPage } from "../pages/LoginPage";
import { CartPage } from "../pages/Cart/CartPage";
import CategoryPage from "../pages/CategoryPage";

export const Allroutes = ({endPointState,setEndPointState}) => {
  console.log(endPointState,"yuytt");
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />

      <Route path="/:categoryName" element={<CategoryPage />} />

      <Route path="/productDetails/:id" element={<ProductDetails />} />

       <Route path={`${endPointState}/:id`} element={<ProductDetails />} /> 

      <Route path="cartPage" element={<CartPage />} />

      <Route path="signin" element={<Signin />} />

      <Route path="LoginPage" element={<LoginPage />} />
      <Route path="/search" element={<SearchResults />} />

    
    </Routes>
  );
};
