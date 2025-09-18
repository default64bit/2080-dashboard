"use client";
import { Tabs, TabsList, TabsTrigger } from "@/components/shadcn/Tabs";
import { useContext } from "react";
import { DashboardContext } from "../Dashboard";

const TopSellersTabs = () => {
    const dashboard = useContext(DashboardContext);

    const setActiveTab = (v: string) => {
        if (dashboard.value.topSellersMode === v) return;
        if (v !== "products" && v !== "sizes" && v !== "branches") return;
        dashboard.dispatch({ type: "setV", dashboard: { ...dashboard.value, topSellersMode: v } });
    };

    return (
        <Tabs defaultValue="products" onValueChange={setActiveTab}>
            <TabsList className="flex items-center justify-between gap-2 h-9 bg-neutral-700 text-white">
                <TabsTrigger className="flex items-center justify-center gap-2 w-full h-full py-2" value="products">
                    <span className="inline-block mt-0.5 text-[13px]">محصولات</span>
                </TabsTrigger>
                <TabsTrigger className="flex items-center justify-center gap-2 w-full h-full py-2" value="sizes">
                    <span className="inline-block mt-0.5 text-[13px]">سایزها</span>
                </TabsTrigger>
                <TabsTrigger className="flex items-center justify-center gap-2 w-full h-full py-2" value="branches">
                    <span className="inline-block mt-0.5 text-[13px]">شعبه ها</span>
                </TabsTrigger>
            </TabsList>
        </Tabs>
    );
};

export default TopSellersTabs;
