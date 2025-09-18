"use client";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/shadcn/Select";
import { Separator } from "@/components/shadcn/Seperator";
import { Dispatch, createContext, useReducer, useState } from "react";
import { TbLayoutDashboard } from "react-icons/tb";

export interface Dashboard {
    time: string;
    mainChartMode: "income" | "orders" | "users";
    topSellersMode: "products" | "sizes" | "branches";
}
type actionType = { type: "setV"; dashboard: Dashboard };

const inital: Dashboard = {
    time: "today",
    mainChartMode: "income",
    topSellersMode: "products",
};
const contextInitalValue: { value: Dashboard; dispatch: Dispatch<actionType> } = { value: inital, dispatch: () => {} };
export const DashboardContext = createContext(contextInitalValue);

const reducer = (state: Dashboard, action: actionType) => {
    let newState: Dashboard = state;
    switch (action.type) {
        case "setV":
            newState = action.dashboard;
            break;
    }
    return newState;
};

const Dashboard = ({ children }: Readonly<{ children: React.ReactNode }>) => {
    const [value, dispatch] = useReducer(reducer, inital);

    const setTime = (v: string) => {
        if (value.time === v) return;
        dispatch({ type: "setV", dashboard: { ...value, time: v } });
    };

    return (
        <>
            <header className="flex flex-col items-start gap-3">
                <div className="flex flex-wrap items-center justify-between gap-4 w-full">
                    <h1 className="flex items-center gap-2 text-3xl font-bold ">
                        <TbLayoutDashboard className="shrink-0" size="2rem" />
                        <span>داشبورد</span>
                        <span className="w-10 h-4 bg-cafe-success-700"></span>
                    </h1>
                    <Select defaultValue="today" onValueChange={setTime}>
                        <SelectTrigger className="w-28 h-10 border-0 rounded-md bg-foreground text-background">
                            <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="today">امروز</SelectItem>
                            <SelectItem value="yesterday">دیروز</SelectItem>
                            <SelectItem value="this_week">این هفته</SelectItem>
                            <SelectItem value="last_week">هفته پیش</SelectItem>
                            <SelectItem value="this_month">این ماه</SelectItem>
                            <SelectItem value="last_month">ماه پیش</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
            </header>
            <Separator className="my-4" />
            <div className="flex flex-wrap md:flex-nowrap items-start gap-6 w-full max-w-screen-2xl mx-auto">
                <DashboardContext.Provider value={{ value, dispatch }}>{children}</DashboardContext.Provider>
            </div>
        </>
    );
};

export default Dashboard;
