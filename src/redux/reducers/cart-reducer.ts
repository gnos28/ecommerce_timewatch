import * as actionTypes from "./cart-types";
import allProducts from "../../services/watches";
import { CartState, CartItem, Product, Action } from "../../types";

const INITIAL_STATE: CartState = {
  allProducts: allProducts, //products without qty
  cart: [], //product with added qty
  currentItem: null,
};

const cartReducer = (state: CartState = INITIAL_STATE, action: Action): CartState => {
  switch (action.type) {
    case actionTypes.LOAD_PRODUCTS:
      return {
        ...state,
        allProducts: [...state.allProducts, action.payload.products],
      };
    case actionTypes.ADD_TO_CART:
      //get the item from products array
      //const products = action.payload.products;
      const item = state.allProducts.find(
        (prod) => prod.id === action.payload.id
      );
      
      if (!item) return state;

      const currentQtyInCart = state.cart.find(cartItem => cartItem.id === item.id)?.qty || 0;

      //
      if (currentQtyInCart >= item.maxQuantity) {
        alert("Sorry, the quantity for this product is finished");
        let btn = action.payload.event.currentTarget;
        btn.setAttribute("disabled", "true");
        btn.setAttribute("variant", "danger");
        btn.classList.remove("btn-dark");
        btn.classList.toggle("btn-danger");
        btn.innerHTML = "sold out";
        return state; 
      } else {
        alert(`${item.name} is added to cart successfuly`);
      }

      //check if the item is in cart already
      const inCart = state.cart.find((cartItem) =>
        cartItem.id === action.payload.id
      );

      return {
        ...state,
        cart: inCart
          ? state.cart.map((cartItem) =>
              cartItem.id === action.payload.id
                ? { ...cartItem, qty: cartItem.qty + 1 }
                : cartItem
            )
          : [...state.cart, { ...item, qty: 1 }],
      };
    case actionTypes.DELETE_FROM_CART:
      return {
        ...state,
        cart: state.cart.filter((item) => item.id !== action.payload.id),
      };
    case actionTypes.ADJUST_QUANTITY:
      return {
        ...state,
        cart: state.cart.map((item) =>
          item.id === action.payload.id
            ? { ...item, qty: action.payload.qty }
            : item
        ),
        currentItem:
          state.currentItem && state.currentItem.id === action.payload.id
            ? { ...state.currentItem, qty: action.payload.qty } as any // casting to any because Product doesn't have qty, but strictly currentItem in state is Product | null. If it needs qty, type should be CartItem | null
            : state.currentItem,
      };
    case actionTypes.LOAD_CURRENT_ITEM:
      return {
        ...state,
        currentItem: action.payload,
      };
    default:
      return state;
  }
};

export default cartReducer;
