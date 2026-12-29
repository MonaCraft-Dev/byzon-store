import { useContext } from "react";
import { CartContextState } from "./cart-context";

export const useCart = () => useContext(CartContextState);
