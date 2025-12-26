import allProducts from "../../services/watches";
import { WishState, WishItem, Action } from "../../types";

const initialState: WishState = {
  allProducts: allProducts,
  wish: [],
};

const ReduxWish = (state: WishState = initialState, action: Action): WishState => {
  switch (action.type) {
    case "ADD_TO_WISH":
     // const wishedPro = state.allProducts.filter((element) => element.isAddedToWishlist === false);
      const item = state.allProducts.find(
        (prod) => prod.id === action.payload.product.id
      );
      
      if (!item) return state;

      const inWish = state.wish.find((wishItem) =>
        wishItem.id === action.payload.product.id
      );

      if (inWish) {
         alert(`${action.payload.product.name} is already in wish list`);
         return state;
      } else {
         alert(`${action.payload.product.name} is added to wish successfuly`);
         action.payload.button.setAttribute("disabled", "true");
         action.payload.button.style.color = "red";
         
         const newItem: WishItem = {
             ...item,
             toCountWish: 1,
             isWished: {
                  dis: "true", 
                  diss: "red",
             }
         };

         return {
            ...state,
            wish: [
              ...state.wish,
              newItem,
            ]
         }
      }
    case "DELETE_FROM_WISH":
      return {
        ...state,
        wish: state.wish.filter((element) => element.id !== action.payload),
      };
    default:
      return state;
  }
};

export default ReduxWish;
