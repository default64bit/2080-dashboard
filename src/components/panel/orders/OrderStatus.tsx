import { cn } from "@/lib/utils";
import { Order } from "@/requests/order.fetch";

const OrderStatus = ({ order, className }: { order: Order; className?: string }) => {
    let elm = <></>;
    switch (order.status) {
        case "pending-payment":
            elm = (
                <span className={cn("inline-flex items-center gap-2 p-0.5 px-2 text-xs font-semibold rounded-full bg-stone-100 text-stone-700", className)}>
                    <div className="w-2 h-2 rounded-full animate-pulse bg-stone-500"></div> منتظر پرداخت
                </span>
            );
            break;
        case "new":
            elm = (
                <span className={cn("inline-flex items-center gap-2 p-0.5 px-2 text-xs font-semibold rounded-full bg-lime-100 text-lime-700", className)}>
                    <div className="w-2 h-2 rounded-full animate-pulse bg-lime-500"></div> جدید
                </span>
            );
            break;
        case "processing":
            elm = (
                <span className={cn("inline-flex items-center gap-2 p-0.5 px-2 text-xs font-semibold rounded-full bg-sky-100 text-sky-700", className)}>
                    <div className="w-2 h-2 rounded-full animate-pulse bg-sky-500"></div> در حال اماده سازی
                </span>
            );
            break;
        case "ready":
            elm = (
                <span className={cn("inline-flex items-center gap-2 p-0.5 px-2 text-xs font-semibold rounded-full bg-emerald-100 text-emerald-700", className)}>
                    <div className="w-2 h-2 rounded-full animate-pulse bg-emerald-500"></div> اماده شده
                </span>
            );
            break;
        case "done":
            elm = (
                <span className={cn("inline-flex items-center gap-2 p-0.5 px-2 text-xs font-semibold rounded-full bg-amber-100 text-amber-700", className)}>
                    <div className="w-2 h-2 rounded-full animate-pulse bg-amber-500"></div> تحویل شده
                </span>
            );
            break;
        case "canceled":
            elm = (
                <span className={cn("inline-flex items-center gap-2 p-0.5 px-2 text-xs font-semibold rounded-full bg-rose-100 text-rose-700", className)}>
                    <div className="w-2 h-2 rounded-full animate-pulse bg-rose-500"></div> کنسل شده
                </span>
            );
            break;
    }
    return elm;
};

export default OrderStatus;
