"use client";
import { memo } from "react";
import AdminContextProvider from "./AdminContext.provider";
import ProductQueryContextProvider from "./ProductQueryContext.provider";

const Providers = ({ children }: Readonly<{ children: React.ReactNode }>) => {
    return (
        <AdminContextProvider>
            <ProductQueryContextProvider>
                <>{children}</>
            </ProductQueryContextProvider>
        </AdminContextProvider>
    );
};

export default memo(Providers);
