import OrderDetails from "@/components/panel/orders/OrderDetails";
import { Order, getSingleOrder } from "@/requests/order.fetch";

let order: Order;

const OrderDetailsFetcher = async ({ orderCode }: { orderCode: string }) => {
    order = await getSingleOrder("server", orderCode);

    return (
        <>
            <OrderDetails order={order} />
        </>
    );
};

export default OrderDetailsFetcher;
