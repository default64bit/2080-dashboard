"use client";
import { useState } from "react";
import { Order, printOrder } from "@/requests/order.fetch";
import { Button } from "@/components/shadcn/Button";
import { TbArrowBack, TbLoader } from "react-icons/tb";

const OrderActions = ({ order, updateOrder }: { order: Order; updateOrder: () => Promise<void> }) => {
    const [loading, setLoading] = useState<boolean>(false);

    const changeStatusHandle = async (newStatus: Order["status"], oldStatus?: Order["status"]) => {
        if (loading) return;
        setLoading(true);

        const R = await fetch(`/api/order/change-status`, {
            method: "PUT",
            headers: { "content-type": "application/json" },
            body: JSON.stringify({ orderId: order.id, newStatus: newStatus }),
        });

        if (!R.ok) {
            setLoading(false);
            console.error({ url: R.url, status: R.status, statusText: R.statusText });
            return;
        }

        if (newStatus === "processing" && oldStatus === "new") printOrder(order, 3).catch(() => {});

        await updateOrder();
        setLoading(false);
    };

    let elm = <></>;
    switch (order.status) {
        case "pending-payment":
            break;
        case "new":
            elm = (
                <>
                    <Button
                        className="flex items-center gap-1.5 p-2.5 hover:bg-sky-700 group"
                        variant="outline"
                        size="sm"
                        onClick={() => changeStatusHandle("processing", "new")}
                    >
                        {loading ? (
                            <TbLoader className="group-hover:text-background animate-spin" />
                        ) : (
                            <TbArrowBack className="text-sky-700 group-hover:text-background" size="1.1rem" />
                        )}
                        <span className="group-hover:text-background">در حال اماده سازی</span>
                    </Button>
                </>
            );
            break;
        case "processing":
            elm = (
                <>
                    <Button
                        className="flex items-center gap-1.5 p-2.5 hover:bg-emerald-700 group"
                        variant="outline"
                        size="sm"
                        onClick={() => changeStatusHandle("ready")}
                    >
                        {loading ? (
                            <TbLoader className="group-hover:text-background animate-spin" />
                        ) : (
                            <TbArrowBack className="text-emerald-700 group-hover:text-background" size="1.1rem" />
                        )}
                        <span className="group-hover:text-background">اماده شده</span>
                    </Button>
                </>
            );
            break;
        case "ready":
            elm = (
                <>
                    <Button
                        className="flex items-center gap-1.5 p-2.5 hover:bg-amber-700 group"
                        variant="outline"
                        size="sm"
                        onClick={() => changeStatusHandle("done")}
                    >
                        {loading ? (
                            <TbLoader className="group-hover:text-background animate-spin" />
                        ) : (
                            <TbArrowBack className="text-amber-700 group-hover:text-background" size="1.1rem" />
                        )}
                        <span className="group-hover:text-background">تحویل شده</span>
                    </Button>
                    <Button
                        className="flex items-center gap-1.5 p-2.5 hover:bg-sky-700 group"
                        variant="outline"
                        size="sm"
                        onClick={() => changeStatusHandle("processing", "ready")}
                    >
                        {loading ? (
                            <TbLoader className="group-hover:text-background animate-spin" size="1.1rem" />
                        ) : (
                            <TbArrowBack className="text-sky-700 group-hover:text-background" size="1.1rem" />
                        )}
                        <span className="group-hover:text-background">در حال اماده سازی</span>
                    </Button>
                </>
            );
            break;
        case "done":
            break;
        case "canceled":
            break;
    }
    return elm;
};

export default OrderActions;
