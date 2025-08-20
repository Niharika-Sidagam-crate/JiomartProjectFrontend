import { CartEmpty } from "./components/CartEmpty";
import { Cart } from "./Cart";
import { useCart } from "../../context/CartContext";



export const CartPage = () => {
   const { cartList } = useCart();
   console.log(cartList, "cartlist")
  return (
    <main>
  
        {cartList.length ? <Cart /> :  < CartEmpty /> }
 
    </main>
  )
}
