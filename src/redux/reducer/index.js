import { combineReducers } from "redux";
import { CartReducer } from "./AddToCartReducer";
import { AuthReducer } from "./AuthReducer";

export const rootReducer = combineReducers({
    CartReducer,
    AuthReducer
})
