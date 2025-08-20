import { createContext, useContext, useReducer, useEffect} from "react"
import { CartReducer } from "../reducer";
const cartInitialState= {
    cartList: [],
    total: 0,
    error: null
}

const email = localStorage.getItem("email");
const password = localStorage.getItem("password");
const userId = localStorage.getItem("userId"); // save userId after login
console.log(userId, "user")

const CartContext = createContext(cartInitialState);
export const CartProvider = ({children}) => {
  const [state, dispatch] = useReducer(CartReducer, cartInitialState);

  
useEffect(() => {
  const fetchCart = async () => {
    try {
      const response = await fetch(`https://localhost:7151/api/CartItems/${userId}`, {
        headers: {
          "Authorization": "Basic " + btoa(`${email}:${password}`),
        }
      });

      if (!response.ok) {
        throw new Error("Failed to fetch cart");
      }

      const data = await response.json();

      dispatch({
        type: "SET_CART",
        payload: { 
          products: data.cartItems, 
          total: data.totalPrice 
        }
      });
    } catch (error) {
      console.error("Error fetching cart:", error);
    }
  };

  if (userId) {
    fetchCart();
  }
}, [userId]);



const addToCart = async (product) => {
  try {
    const response = await fetch("https://localhost:7151/api/CartItems/add", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: "Basic " + btoa(`${email}:${password}`),
      },
      body: JSON.stringify({
        productId: product.id,
        quantity: 1,
      }),
    });

    if (!response.ok) {
      throw new Error("Failed to add product");
    }

    // Fetch updated cart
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
    console.error("Add to cart failed:", error);
  }
};

     // ✅ Remove item from cart API call
  const removeFromCart = async (product) => {
    console.log(product, "-----------")
    try {
      const response = await fetch(`https://localhost:7151/api/CartItems/remove?userId=${userId}&productId=${product.productId}`, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
           "Authorization": "Basic " + btoa(`${email}:${password}`),
        },
      });

      if (!response.ok) {
        throw new Error("Failed to remove item");
      }

      // ✅ Update UI state after successful delete
      dispatch({ type: "REMOVE_FROM_CART", payload: product });
    } catch (error) {
      console.error("Error removing cart item:", error);
    }
  };


  


    // const updatedTotal = (products) => {
    //   let total = 0;
    //   products.forEach(product => total = total+product.price);

    //   dispatch({
    //     type: "UPDATE_TOTAL",
    //     payload: {
    //       total: total
    //     }
    //   })
    // }


    const updatedTotal = (products) => {
  const total = products.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  dispatch({
    type: "UPDATE_TOTAL",
    payload: { total },
  });
};
    const value ={
      total:state.total,
      cartList:state.cartList,
      error: state.error,
      addToCart,
      removeFromCart
    };
  return (
    <CartContext.Provider value={value}>
        {children}
    </CartContext.Provider>
  )
}
export const useCart = () => {
  const context = useContext(CartContext);
  return context;
}

