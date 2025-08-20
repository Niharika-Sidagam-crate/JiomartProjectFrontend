

// import { useState } from "react";
// import { Link } from "react-router-dom";
// import { useCart } from "../../../context/CartContext";

// export const CartCard = ({ cartItem }) => {
//   const email = localStorage.getItem("email");
// const password = localStorage.getItem("password");
//   const BASE_URL = "https://localhost:7151/productImages";
//   const { state, removeFromCart } = useCart(); // Make sure this works properly in your context

//   const [count, setCount] = useState(cartItem.quantity || 1); // Use product quantity or default to 1

//   const increment = async () => {
//   try {
//     const response = await fetch(`https://localhost:7151/api/CartItems/update/${cartItem.cartItemId}`, {
//       method: "PUT",
//       headers: {
//         "Content-Type": "application/json",
//         Authorization: "Basic " + btoa(`${email}:${password}`),
//       },
//       body: JSON.stringify({
//         // productId: product.productId,
//         productId: cartItem.product.id,   // productId comes from nested product object
//         quantity: count + 1,
//       }),
//     });
//     console.log(cartItem.id, "---------");

//     if (!response.ok) {
//       throw new Error("Failed to update quantity");
//     }

//     setCount((prevCount) => prevCount + 1);
//     // Optionally fetch updated cart to ensure consistency
//   } catch (error) {
//     console.error("Error updating quantity:", error);
//   }
// };

// const decrement = async () => {
//   if (count > 1) {
//     setCount((prevCount) => prevCount - 1);
//     try {
//       const response = await fetch(`https://localhost:7151/api/CartItems/update/${cartItem.cartItemId}`, {
//         method: "PUT",
//         headers: {
//           "Content-Type": "application/json",
//           Authorization: "Basic " + btoa(`${email}:${password}`),
//         },
//         body: JSON.stringify({
//           // productId: product.productId,
//           productId: cartItem.product.id,   // productId comes from nested product object
//           quantity: count - 1,
//         }),
//       });
     
//       if (!response.ok) {
//         throw new Error("Failed to update quantity");
//       }

//       setCount((prevCount) => prevCount - 1);
//     } catch (error) {
//       console.error("Error updating quantity:", error);
//     }
//   } else {
//     removeFromCart({ id: cartItem.id });
//   }
// };

//   if (!cartItem) {
//     return null;
//   }
// return (
//   <div className="flex">
//     <div className="text-left p-4 mb-4 w-[750px] mr-[25px] border-b border-b-gray-200">
//       <div className="flex p-2 pr-2">
//         <p className="text-green-600 text-[10px] bg-green-100 mr-2">Quick</p>
//         <p className="text-[10px]"> Delivery in 10 to 30 mins</p>
//       </div>
//       <p className="text-green-600 text-sm bg-green-100 p-2">
//         Yay! You get FREE delivery with this Basket
//       </p>
//       <div className="flex items-center mt-2">
//         <img
//           src={`${BASE_URL}${cartItem.product.imagePath}`} // Access nested imagePath
//           alt={cartItem.product.productName}
//           className="w-12 h-12 mr-4"
//         />
//         <div>
//           <p className="text-sm">{cartItem.product.productName}</p>
//           <p className="text-gray-600 line-through text-xs">₹{cartItem.product.originalPrice}</p>
//           <p className="text-black font-bold">₹{cartItem.product.price}</p>
//         </div>
//       </div>
//       <div className="flex justify-between">
//         <Link to="/">
//           <p className="text-[#0c5273] font-bold mt-4">Save for later</p>
//         </Link>
//         <div className="text-center m-8">
//           <div className="flex gap-4">
//             <button
//               onClick={decrement}
//               className="w-12 h-12 flex items-center justify-center text-xl rounded-full border border-gray-300 hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-gray-300 transition-colors"
//               aria-label="Decrease count"
//             >
//               -
//             </button>
//             <span className="text-xl font-medium w-8 text-center pt-2">{count}</span>
//             <button
//               onClick={increment}
//               className="w-12 h-12 flex items-center justify-center text-xl rounded-full border border-gray-300 hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-gray-300 transition-colors"
//               aria-label="Increase count"
//             >
//               +
//             </button>
//           </div>
//         </div>
//       </div>
//     </div>
//   </div>
// );

// };


import { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../../../context/CartContext";

export const CartCard = ({ product }) => {
  const email = localStorage.getItem("email");
  const password = localStorage.getItem("password");
  const userId = localStorage.getItem("userId");
  const BASE_URL = "https://localhost:7151/productImages";
  const { removeFromCart, dispatch } = useCart();

  const [count, setCount] = useState(product?.quantity ?? 1);
  const increment = async () => {
  try {
    const url = `https://localhost:7151/api/CartItems/update?customerId=${userId}&productId=${product.productId}&quantity=${count + 1}`;
    const response = await fetch(url, {
      method: "PUT",
      headers: {
        Authorization: "Basic " + btoa(`${email}:${password}`),
      },
    });

    if (!response.ok) {
      throw new Error(`Failed to update quantity: ${response.status} ${response.statusText}`);
    }

    setCount(count + 1);
    const cartResponse = await fetch(`https://localhost:7151/api/CartItems/${userId}`, {
      headers: {
        Authorization: "Basic " + btoa(`${email}:${password}`),
      },
    });

    if (!cartResponse.ok) {
      throw new Error("Failed to fetch updated cart");
    }

    const data = await cartResponse.json();
    dispatch({
      type: "SET_CART",
      payload: {
        products: data.cartItems,
        total: data.totalPrice,
      },
    });
  } catch (error) {
    console.error("Error updating quantity:", error);
  }
};

const decrement = async () => {
  if (count <= 1) {
    removeFromCart({ id: product.id, productId: product.productId });
    return;
  }

  try {
    const url = `https://localhost:7151/api/CartItems/update?customerId=${userId}&productId=${product.productId}&quantity=${count - 1}`;
    const response = await fetch(url, {
      method: "PUT",
      headers: {
        Authorization: "Basic " + btoa(`${email}:${password}`),
      },
    });

    if (!response.ok) {
      throw new Error(`Failed to update quantity: ${response.status} ${response.statusText}`);
    }

    setCount(count - 1);
    const cartResponse = await fetch(`https://localhost:7151/api/CartItems/${userId}`, {
      headers: {
        Authorization: "Basic " + btoa(`${email}:${password}`),
      },
    });

    if (!cartResponse.ok) {
      throw new Error("Failed to fetch updated cart");
    }

    const data = await cartResponse.json();
    dispatch({
      type: "SET_CART",
      payload: {
        products: data.cartItems,
        total: data.totalPrice,
      },
    });
  } catch (error) {
    console.error("Error updating quantity:", error);
  }
};

  // Return null if product is undefined or missing required properties
  if (!product || !product.product || !product.id || !product.productId) {
    console.warn("Invalid product data:", product);
    return null;
  }

  return (
    <div className="flex">
      <div className="text-left p-4 mb-4 w-[750px] mr-[25px] border-b border-b-gray-200">
        <div className="flex p-2 pr-2">
          <p className="text-green-600 text-[10px] bg-green-100 mr-2">Quick</p>
          <p className="text-[10px]"> Delivery in 10 to 30 mins</p>
        </div>
        <p className="text-green-600 text-sm bg-green-100 p-2">
          Yay! You get FREE delivery with this Basket
        </p>
        <div className="flex items-center mt-2">
          <img
            src={`${BASE_URL}${product.product.imagePath}`}
            alt={product.product.productName}
            className="w-12 h-12 mr-4"
          />
          <div>
            <p className="text-sm">{product.product.productName}</p>
            <p className="text-gray-600 line-through text-xs">₹{product.product.originalPrice}</p>
            <p className="text-black font-bold">₹{product.product.price}</p>
          </div>
        </div>
        <div className="flex justify-between">
          <Link to="/">
            <p className="text-[#0c5273] font-bold mt-4">Save for later</p>
          </Link>
          <div className="text-center m-8">
            <div className="flex gap-4">
              <button
                onClick={decrement}
                className="w-12 h-12 flex items-center justify-center text-xl rounded-full border border-gray-300 hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-gray-300 transition-colors"
                aria-label="Decrease count"
              >
                -
              </button>
              <span className="text-xl font-medium w-8 text-center pt-2">{count}</span>
              <button
                onClick={increment}
                className="w-12 h-12 flex items-center justify-center text-xl rounded-full border border-gray-300 hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-gray-300 transition-colors"
                aria-label="Increase count"
              >
                +
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};