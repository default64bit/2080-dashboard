"use client";
import { Tabs, TabsList, TabsTrigger } from "@/components/shadcn/Tabs";
import { useContext } from "react";
import { DashboardContext } from "../Dashboard";

const ChartTabs = () => {
    const dashboard = useContext(DashboardContext);

    const setActiveTab = (v: string) => {
        if (dashboard.value.mainChartMode === v) return;
        if (v !== "income" && v !== "orders" && v !== "users") return;
        dashboard.dispatch({ type: "setV", dashboard: { ...dashboard.value, mainChartMode: v } });
    };

    return (
        <Tabs defaultValue="income" onValueChange={setActiveTab}>
            <TabsList className="flex justify-between gap-2 bg-neutral-800 text-white">
                <TabsTrigger className="flex items-center gap-2 w-full" value="income">
                    درآمد
                </TabsTrigger>
                <TabsTrigger className="flex items-center gap-2 w-full" value="orders">
                    سفارشات
                </TabsTrigger>
                <TabsTrigger className="flex items-center gap-2 w-full" value="users">
                    کاربران
                </TabsTrigger>
            </TabsList>
        </Tabs>
    );
};

export default ChartTabs;
