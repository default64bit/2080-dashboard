import { cache } from "react";
import { PaginatedResponse, QueryParam } from "@/interfaces/request.interface";
import { addServerHeaders } from "@/lib/utils.server";

export interface Order {
    id: string;
    orderCode: string;

    user: {
        firstName: string;
        lastName: string;
    };

    customerFullName?: string;
    mobile?: string;

    cart: {
        product: {
            id: string;
            slug: string;
            name: string;
            price: number;
            discountedAmount?: number;
            singleSize?: boolean;
        };
        size: {
            id: string;
            name: string;
            slug: string;
            volume: string;
        };
        recipe: {
            id: string;
            name: string;
            value: number;
            count?: number;
            price: number;
            unit: string;
        }[];
        count: number;
        comboItem?: boolean;
    }[];

    orderType: "dine-in" | "take-away" | "delivery" | "branch-locals-delivery";
    status: "pending-payment" | "new" | "processing" | "ready" | "done" | "canceled";
    discountList: { text: string; amount: number }[];
    totalDiscountAmount: number;
    totalPrice: number;
    payablePrice: number;

    userAddress?: {
        id: string;
        title: string;
        address: string;
        location: { lat: number; lng: number };
    };
    branch: {
        id: string;
        name: string;
        slug: string;
        address: string;
        tellphone: string;
    };
    readyAt?: Date;

    bill?: Bill;

    createdAt: Date;
}

export interface Bill {
    id: string;
    payableAmount: number;
}

export interface DefaultRecipe {
    name: string;
    slug?: string;
    value: string;
}

export const getOrdersList = cache(
    async (mode: "server" | "client", query: QueryParam = {}, statusTypes: Array<Order["status"]> = []): Promise<PaginatedResponse<Order>> => {
        const UrlBase = mode === "server" ? process.env.API_BASE_URL : "/api";
        let requestInit: RequestInit = { method: "GET", next: { revalidate: 0 } };

        let queryParams: string[] = [];
        if (query.search) queryParams.push(`search=${query.search}`);
        if (query.page) queryParams.push(`page=${query.page}`);
        if (query.pp) queryParams.push(`pp=${query.pp}`);
        if (query.sort_type) queryParams.push(`sort_type=${query.sort_type}`);
        if (query.sort) queryParams.push(`sort=${query.sort}`);
        if (statusTypes.length) queryParams.push(`status_types=${statusTypes.join("|")}`);

        if (mode === "server") requestInit = await addServerHeaders(requestInit);

        const R = await fetch(`${UrlBase}/order/with-pagination?${queryParams.join("&")}`, requestInit)
            .then((response) => response)
            .catch((error) => {
                console.error({ error });
                return new Response(error, { status: 500, statusText: "Internal Error" });
            });

        if (R.status >= 400) {
            console.error({ url: R.url, status: R.status, statusText: R.statusText });
            throw Error(`Couldn't get the orders`, { cause: R.status });
        }

        return (await R.json().catch((e) => {})) || [];
    },
);

export const getSingleOrder = cache(async (mode: "server" | "client", orderCode: string): Promise<Order> => {
    const UrlBase = mode === "server" ? process.env.API_BASE_URL : "/api";
    let requestInit: RequestInit = { method: "GET", next: { revalidate: 0 } };

    if (mode === "server") requestInit = await addServerHeaders(requestInit);

    const R = await fetch(`${UrlBase}/order/by-code/${orderCode}`, requestInit)
        .then((response) => response)
        .catch((error) => {
            console.error({ error });
            return new Response(error, { status: 500, statusText: "Internal Error" });
        });

    if (R.status >= 400) {
        console.error({ url: R.url, status: R.status, statusText: R.statusText });
        throw Error(`Couldn't get the order`, { cause: R.status });
    }

    return (await R.json().catch((e) => {})) || undefined;
});

export const checkNewOrders = cache(async (mode: "server" | "client"): Promise<Order[]> => {
    const UrlBase = mode === "server" ? process.env.API_BASE_URL : "/api";
    let requestInit: RequestInit = { method: "GET", next: { revalidate: 0 } };

    if (mode === "server") requestInit = await addServerHeaders(requestInit);

    const R = await fetch(`${UrlBase}/order/get-news`, requestInit)
        .then((response) => response)
        .catch((error) => {
            console.error({ error });
            return new Response(error, { status: 500, statusText: "Internal Error" });
        });

    if (R.status >= 400) {
        console.error({ url: R.url, status: R.status, statusText: R.statusText });
        throw Error(`Couldn't get the new orders`, { cause: R.status });
    }

    return (await R.json().catch((e) => {})) || undefined;
});

export const printOrder = cache(async (order: Order, printCount?: number, withPrices?: boolean): Promise<boolean> => {
    const body: any = {
        orderCode: order.orderCode,
        orderType: order.orderType,
        customer: order.customerFullName || `${order.user.firstName} ${order.user.lastName}`,
        address: order.userAddress?.address || undefined,
        date: order.createdAt,
        qr: `${process.env.NEXT_PUBLIC_URL}/orders/${order.orderCode}`,
        items: [],
        printCount: printCount || 1,
        withPrices,
        payableAmount: order.bill?.payableAmount || 0,
        discountList: order.discountList,
    };
    order.cart.forEach((item, i) => {
        body.items.push({
            name: item.product.name,
            singleSize: item.product.singleSize,
            size: item.size,
            recipe: item.recipe,
            count: item.count,
            price: item.product.price,
        });
    });

    let requestInit: RequestInit = { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body) };

    const R = await fetch(`http://localhost:9900/print-window`, requestInit)
        .then((response) => response)
        .catch((error) => {
            console.log({ error });
            return new Response(error, { status: 500, statusText: "Internal Error" });
        });

    if (R.status >= 400) throw Error(`Couldn't print the order`, { cause: R.status });
    return R.ok || false;
});

export interface PosResponse {
    InvoiceId: string;
    TransactionDateTime: number;
    IsSuccess: boolean;
    TransactionRequest: {
        InvoiceId: string;
        Price: number;
        AmountByUnit: number;
        Unit: "toman" | "rial";
        PosConfig: {
            Ip: string;
            Port: number;
            Provider: string;
            ProvidersEnum: number;
            Timeout: number; // in seconds
            TerminalId: string;
            BankAccount: string;
        };
    };
    PosResponse: {
        Code: number;
        Message: string;
        customerCardNumber: string;
        TransactionId: string;
        TraceNumber: string;
        ReferenceNumber: string;
    };
}
export const sendToPos = cache(async (order: Order): Promise<PosResponse> => {
    const body: any = {
        price: order.bill?.payableAmount,
        orderId: order.id,
        billId: order.bill?.id,
    };
    let requestInit: RequestInit = {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(body),
        signal: AbortSignal.timeout(30_000),
    };

    const R = await fetch(`http://localhost:9900/pos`, requestInit)
        .then((response) => response)
        .catch((error) => {
            console.log({ error });
            return new Response(error, { status: 500, statusText: "Internal Error" });
        });

    if (R.status >= 400) throw Error(`Couldn't request the POS`, { cause: R.status });
    return (await R.json().catch((e) => ({}))) || {};
});
