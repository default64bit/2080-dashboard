"use client";
import { Admin } from "@/requests/admin.fetch";
import { useReducer, createContext, Dispatch } from "react";

type actionType = { type: "setAdmin"; admin: Admin };

const inital: Admin = {
    firstName: "",
    lastName: "",
    phone: "",
    role: { name: "", permissions: [] },
};
const contextInitalValue: { value: Admin; dispatch: Dispatch<actionType> } = { value: inital, dispatch: () => {} };
export const AdminContext = createContext(contextInitalValue);

const reducer = (state: Admin, action: actionType) => {
    let newState: Admin = state;
    switch (action.type) {
        case "setAdmin":
            newState = action.admin;
            break;
    }
    return newState;
};

const AdminContextProvider = ({ children }: Readonly<{ children: React.ReactNode }>) => {
    const [value, dispatch] = useReducer(reducer, inital);
    return <AdminContext.Provider value={{ value, dispatch }}>{children}</AdminContext.Provider>;
};

export default AdminContextProvider;
