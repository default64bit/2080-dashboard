import React from "react";
import SalesList from "./SalesList";
import { getProductSales } from "@/requests/dashboard.fetch";

const ProductSalesFetcher = async () => {
    const products = await getProductSales("server", "income").catch(() => []);

    const updater = async (time: string) => {
        "use server";
        return await getProductSales("server", time).catch(() => []);
    };

    return <SalesList initialProducts={products} updater={updater} />;
};

export default ProductSalesFetcher;
