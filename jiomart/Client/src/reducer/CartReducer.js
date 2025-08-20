

// export const CartReducer = (state, action) => {

//     const {type, payload } = action;

//     switch(type){
//          case "SET_CART":
//       return {
//         ...state,
//         cartList: action.payload.products,
//         total: action.payload.total
//       };
//         case "ADD_TO_CART":
//             return {...state, cartList:payload.products}
//         case "REMOVE_FROM_CART":
//             // return {...state, cartList:payload.products}
//              return {
//                 ...state,
//                 cartList: state.cartList.filter(item => item.cartItemId !== action.payload),
//              }
//         case "UPDATE_TOTAL":
//             return {...state, total: payload.total}
//         default:
//             throw new Error("No case Found In cartReducer")
//     }
    
// }



// export const CartReducer = (state, action) => {
//   const { type, payload } = action;

//   switch (type) {
//     case "SET_CART":
//       return {
//         ...state,
//         cartList: payload.products,
//         total: payload.total,
//         error: null,
//       };
//     case "ADD_TO_CART":
//       return { ...state, cartList: payload.products, error: null };
//     case "REMOVE_FROM_CART":
//       return {
//         ...state,
//         cartList: state.cartList.filter((item) => item.id !== payload.id), // Use `id` instead of `cartItemId`
//         error: null,
//       };
//     case "UPDATE_TOTAL":
//       return { ...state, total: payload.total, error: null };
//     case "SET_ERROR":
//         return {...state, error: payload}
//     default:
//       throw new Error("No case found in CartReducer");
//   }
// };



export const CartReducer = (state, action) => {
  const { type, payload } = action;

  switch (type) {
    case "SET_CART":
      return {
        ...state,
        cartList: payload.products,
        total: payload.total,
      };
    case "ADD_TO_CART":
      return { ...state, cartList: payload.products };
    case "REMOVE_FROM_CART":
      return {
        ...state,
        cartList: state.cartList.filter((item) => item.id !== payload.id), // Use `id` instead of `cartItemId`
      };
    case "UPDATE_TOTAL":
      return { ...state, total: payload.total };
    default:
      throw new Error("No case found in CartReducer");
  }
};