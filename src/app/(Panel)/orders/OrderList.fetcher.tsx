import { columns } from "@/components/panel/orders/OrderColumns";
import OrderList from "@/components/panel/orders/OrderList";
import { PaginatedResponse, QueryParam } from "@/interfaces/request.interface";
import { Order, getOrdersList } from "@/requests/order.fetch";

const OrderListFetcher = async () => {
    let { records, total, page, pageTotal } = await getOrdersList("server");

    const reFetchOrders = async (queryParam: QueryParam, statusTypes: Array<Order["status"]> = []): Promise<PaginatedResponse<Order>> => {
        "use server";
        return await getOrdersList("server", { page, ...queryParam }, statusTypes);
    };

    return (
        <>
            <OrderList dataTable={{ columns, data: records, paginationMetadata: { total, page, pageTotal }, fetcher: reFetchOrders }} />
        </>
    );
};

export default OrderListFetcher;
