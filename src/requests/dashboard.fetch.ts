import { cache } from "react";
import { addServerHeaders } from "@/lib/utils.server";
import { Dashboard } from "@/components/panel/dashboard/Dashboard";
import { Size } from "./size.fetch";
import { Product } from "./product.fetch";

export interface TopValueResponse {
    name: "income" | "orders" | "customers";
    value: number;
    percent: number;
}
export const getTopValue = cache(async (mode: "server" | "client", type: TopValueResponse["name"], time?: string): Promise<TopValueResponse | undefined> => {
    const UrlBase = mode === "server" ? process.env.API_BASE_URL : "/api";
    let requestInit: RequestInit = { method: "GET", next: { revalidate: 0 } };

    let queryParams: string[] = [];
    queryParams.push(`time=${time || "today"}`);
    queryParams.push(`type=${type}`);

    if (mode === "server") requestInit = await addServerHeaders(requestInit);

    const R = await fetch(`${UrlBase}/analytics/basic-counts?${queryParams.join("&")}`, requestInit)
        .then((response) => response)
        .catch((error) => {
            console.error({ error });
            return new Response(error, { status: 500, statusText: "Internal Error" });
        });

    if (R.status >= 400) throw Error(`Couldn't get the ${type} of top values`, { cause: R.status });

    return (await R.json().catch((e) => {})) || undefined;
});

export interface MainChartResponse {
    data: number[];
    labels: string[];
}
export const getMainChart = cache(async (mode: "server" | "client", type: Dashboard["mainChartMode"], time?: string): Promise<MainChartResponse> => {
    const UrlBase = mode === "server" ? process.env.API_BASE_URL : "/api";
    let requestInit: RequestInit = { method: "GET", next: { revalidate: 0 } };

    let queryParams: string[] = [];
    queryParams.push(`time=${time || "today"}`);
    queryParams.push(`type=${type}`);

    if (mode === "server") requestInit = await addServerHeaders(requestInit);

    const R = await fetch(`${UrlBase}/analytics/main-chart?${queryParams.join("&")}`, requestInit)
        .then((response) => response)
        .catch((error) => {
            console.error({ error });
            return new Response(error, { status: 500, statusText: "Internal Error" });
        });

    if (R.status >= 400) throw Error(`Couldn't get the ${type} of main chart`, { cause: R.status });

    return (await R.json().catch((e) => {})) || { data: [], labels: [] };
});

export interface TopSellersResponse {
    sells: number;
    model: (Size | Product) & { image: string };
}
export const getTopSellers = cache(async (mode: "server" | "client", type: Dashboard["topSellersMode"], time?: string): Promise<TopSellersResponse[]> => {
    const UrlBase = mode === "server" ? process.env.API_BASE_URL : "/api";
    let requestInit: RequestInit = { method: "GET", next: { revalidate: 0 } };

    let queryParams: string[] = [];
    queryParams.push(`time=${time || "today"}`);
    queryParams.push(`type=${type}`);

    if (mode === "server") requestInit = await addServerHeaders(requestInit);

    const R = await fetch(`${UrlBase}/analytics/top-sellers?${queryParams.join("&")}`, requestInit)
        .then((response) => response)
        .catch((error) => {
            console.error({ error });
            return new Response(error, { status: 500, statusText: "Internal Error" });
        });

    if (R.status >= 400) throw Error(`Couldn't get the top sellers`, { cause: R.status });

    return (await R.json().catch((e) => {})) || [];
});

export interface ProductSalesResponse {
    income: number;
    sells: number;
    product: Product;
}
export const getProductSales = cache(async (mode: "server" | "client", time?: string): Promise<ProductSalesResponse[]> => {
    const UrlBase = mode === "server" ? process.env.API_BASE_URL : "/api";
    let requestInit: RequestInit = { method: "GET", next: { revalidate: 0 } };

    let queryParams: string[] = [];
    queryParams.push(`time=${time || "today"}`);

    if (mode === "server") requestInit = await addServerHeaders(requestInit);

    const R = await fetch(`${UrlBase}/analytics/product-sales?${queryParams.join("&")}`, requestInit)
        .then((response) => response)
        .catch((error) => {
            console.error({ error });
            return new Response(error, { status: 500, statusText: "Internal Error" });
        });

    if (R.status >= 400) throw Error(`Couldn't get the product sales`, { cause: R.status });

    return (await R.json().catch((e) => {})) || [];
});
