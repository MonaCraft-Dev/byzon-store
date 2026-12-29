import { useContext } from "react";
import { DataContextState } from "./data-context";

export const useData = () => useContext(DataContextState);
