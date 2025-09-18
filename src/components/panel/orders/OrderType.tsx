import { Order } from "@/requests/order.fetch";
import { TbCup, TbMapPinDown, TbPackageExport, TbTruckDelivery } from "react-icons/tb";

const OrderType = ({ order, className }: { order: Order; className?: string }) => {
    let elm = <></>;
    switch (order.orderType) {
        case "dine-in":
            elm = (
                <span className="flex items-center gap-1">
                    <div className="p-1 bg-slate-200 rounded-full">
                        <TbCup size="1.1rem" />
                    </div>
                    در محل
                </span>
            );
            break;
        case "take-away":
            elm = (
                <span className="flex items-center gap-1">
                    <div className="p-1 bg-slate-200 rounded-full">
                        <TbPackageExport size="1.1rem" />
                    </div>
                    بیرون بر
                </span>
            );
            break;
        case "delivery":
            elm = (
                <span className="flex items-center gap-1">
                    <div className="p-1 bg-slate-200 rounded-full">
                        <TbTruckDelivery size="1.1rem" />
                    </div>
                    ارسال پیک
                </span>
            );
            break;
        case "branch-locals-delivery":
            elm = (
                <span className="flex items-center gap-1">
                    <div className="p-1 bg-slate-200 rounded-full">
                        <TbMapPinDown size="1.1rem" />
                    </div>
                    دلیوری در محدوده
                </span>
            );
            break;
    }
    return elm;
};

export default OrderType;
