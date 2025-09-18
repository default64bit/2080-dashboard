"use client";
import { DataTable, DataTableProps } from "@/components/shadcn/DataTable";
import { Tabs, TabsList, TabsTrigger } from "@/components/shadcn/Tabs";
import { QueryParam } from "@/interfaces/request.interface";
import { checkNewOrders, Order } from "@/requests/order.fetch";
import { useEffect, useState } from "react";

const OrderList = ({ dataTable: { columns, data, paginationMetadata, fetcher } }: { dataTable: DataTableProps<Order, Order[]> }) => {
    const [tableData, setTableData] = useState<Order[]>(data);
    const [statusTypes, setStatusTypes] = useState<string[]>([]);

    let audio = undefined;
    try {
        audio = new Audio("/sounds/notif1.mp3");
    } catch (e) {}

    const OrderListFetcher = async (queryParam: QueryParam) => {
        return await fetcher(queryParam, statusTypes);
    };

    const changeCurrentTab = async (tab: string) => {
        const statusTypes = [];
        switch (tab) {
            case "all":
                break;
            case "actives":
                statusTypes.push("new", "processing", "ready");
                break;
            default:
                statusTypes.push(tab);
        }
        setStatusTypes(statusTypes);
    };

    const updateData = async () => {
        await fetcher({}, statusTypes).then((d) => setTableData(d.records));
    };
    useEffect(() => {
        updateData();
        const updateInterval = setInterval(updateData, 15_000);
        return () => {
            clearInterval(updateInterval);
        };
    }, [statusTypes]);

    const getNewOrders = async () => {
        const newOrders = await checkNewOrders("client");
        // if (order.status === "new" && new Date(order.createdAt) > new Date(Date.now() - 5 * 60 * 1000))
        if (newOrders.length > 0) audio?.play();
    };
    useEffect(() => {
        const updateInterval = setInterval(async () => await getNewOrders(), 15_000);
        return () => {
            clearInterval(updateInterval);
        };
    }, []);

    return (
        <>
            <Tabs defaultValue="all" className="w-full mb-1">
                <TabsList className="flex justify-between gap-2">
                    <TabsTrigger className="flex items-center gap-2 w-full" value="all" onClick={() => changeCurrentTab("all")}>
                        همه سفارشات
                    </TabsTrigger>
                    <TabsTrigger className="flex items-center gap-2 w-full" value="actives" onClick={() => changeCurrentTab("actives")}>
                        سفارشات فعال
                    </TabsTrigger>
                    <TabsTrigger className="flex items-center gap-2 w-full" value="pending-payment" onClick={() => changeCurrentTab("pending-payment")}>
                        <div className="w-2 h-2 rounded-full bg-stone-500"></div>
                        منتظر پرداخت
                    </TabsTrigger>
                    <TabsTrigger className="flex items-center gap-2 w-full" value="new" onClick={() => changeCurrentTab("new")}>
                        <div className="w-2 h-2 rounded-full bg-lime-500"></div>
                        جدید
                    </TabsTrigger>
                    <TabsTrigger className="flex items-center gap-2 w-full" value="processing" onClick={() => changeCurrentTab("processing")}>
                        <div className="w-2 h-2 rounded-full bg-sky-500"></div>
                        در حال اماده سازی
                    </TabsTrigger>
                    <TabsTrigger className="flex items-center gap-2 w-full" value="ready" onClick={() => changeCurrentTab("ready")}>
                        <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
                        اماده شده
                    </TabsTrigger>
                    <TabsTrigger className="flex items-center gap-2 w-full" value="done" onClick={() => changeCurrentTab("done")}>
                        <div className="w-2 h-2 rounded-full bg-amber-500"></div>
                        تحویل شده
                    </TabsTrigger>
                    <TabsTrigger className="flex items-center gap-2 w-full" value="canceled" onClick={() => changeCurrentTab("canceled")}>
                        <div className="w-2 h-2 rounded-full bg-rose-500"></div>
                        کنسل شده
                    </TabsTrigger>
                </TabsList>
            </Tabs>
            <DataTable columns={columns} data={tableData} paginationMetadata={paginationMetadata} fetcher={OrderListFetcher} />
        </>
    );
};

export default OrderList;
