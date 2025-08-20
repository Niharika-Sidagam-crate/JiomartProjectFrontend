
import { useEffect, useState } from "react";
import { useLocation, Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

export const SearchResults = () => {
  const [results, setResults] = useState([]);
  const location = useLocation();
  const BASE_URL = "https://localhost:7151/productImages";

  // Extract "keyword" from query params
  const queryParams = new URLSearchParams(location.search);
  const keyword = queryParams.get("keyword");

  const { addToCart } = useCart();

  useEffect(() => {
    if (!keyword) return;

    fetch(`https://localhost:7151/api/Product/search?keyword=${encodeURIComponent(keyword)}`)
      .then((res) => res.json())
      .then((data) => {
        setResults(data);
        console.log(data, "data");
      })
      .catch((err) => console.error("Error fetching search results:", err));
  }, [keyword]);

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">
        Search Results for "<span className="text-blue-600">{keyword}</span>"
      </h2>
      {results.length > 0 ? (


        <div className="flex justify-center items-center max-w-3xl bg-white p-6 border border-gray-200 rounded-lg  mx-auto m-[40px]">
          {results.map((product) => (

            <div
              key={product.id}
              className="flex items-center w-full"
            >
              <img
                src={`${BASE_URL}${product.imagePath}`}
                alt={product.productName}
                className="w-64 h-64 object-contain mb-4 rounded-lg  border border-gray-200"
              />
              <div className="mt-4 ml-20 pl-20 text-center">
                <h2 className="text-2xl font-semibold text-gray-800">{product.productName}</h2>
                <p className="text-gray-700 mt-1">{product.description}</p>

                <p className="mt-2 text-xl font-bold text-gray-900">
                  ₹{product.price}{" "}
                  <span className="text-sm text-gray-500 line-through">₹{product.originalPrice}</span>{" "}
                  <span className="text-green-500 text-sm">{product.discount}% Off</span>
                </p>
                <p className="text-gray-700 mt-1">EMI Available from ₹{product.emi}</p>
                <p className="text-green-600 font-medium mt-1">
                  {product.bankDiscount} Off on {product.bankOffers}
                </p>
                <p className="text-red-500 font-semibold mt-2">⚡ {product.deal}</p>
                <p className="text-gray-600 mt-2">Warranty: {product.warranty}</p>
                <button
                  onClick={() => addToCart(product)}
                  className="mt-3 inline-block bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                >
                  <span>Add</span>
                </button>
              </div>

            </div>
          ))}
        </div>
      ) : (
        <p className="text-gray-500">No products found.</p>
      )}

    </div>
  );
};

export default SearchResults;
