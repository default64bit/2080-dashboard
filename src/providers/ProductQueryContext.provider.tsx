"use client";
import { useReducer, createContext, Dispatch } from "react";

type extraListingQueries = { searchQuery?: string; categoryFilter?: string };
type actionType = { type: "setExtraQueries"; extraListingQueries: extraListingQueries };

const inital: extraListingQueries = {
    searchQuery: "",
    categoryFilter: undefined,
};
const contextInitalValue: { value: extraListingQueries; dispatch: Dispatch<actionType> } = { value: inital, dispatch: () => {} };
export const ProductQueryContext = createContext(contextInitalValue);

const reducer = (state: extraListingQueries, action: actionType) => {
    let newState: extraListingQueries = state;
    switch (action.type) {
        case "setExtraQueries":
            newState = action.extraListingQueries;
            break;
    }
    return newState;
};

const ProductQueryContextProvider = ({ children }: Readonly<{ children: React.ReactNode }>) => {
    const [value, dispatch] = useReducer(reducer, inital);
    return <ProductQueryContext.Provider value={{ value, dispatch }}>{children}</ProductQueryContext.Provider>;
};

export default ProductQueryContextProvider;
