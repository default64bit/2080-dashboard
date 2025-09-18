import { cache } from "react";
import { PaginatedResponse, QueryParam } from "@/interfaces/request.interface";
import { Image } from "@/interfaces/image.interface";
import { addServerHeaders } from "@/lib/utils.server";
import { Product } from "./product.fetch";
import { Size } from "./size.fetch";

export interface Combo {
    id: string;

    priority?: number;
    images: {
        mainImage: Image;
        thumbnail: Image;
    };
    title: string;
    description?: string;
    hidden: boolean;
    addToCart: boolean;

    products: { product: Product; size: Size }[];
    discountPercent: number;

    createdAt: Date;
}

export const getCombosList = cache(async (mode: "server" | "client", query: QueryParam = {}): Promise<PaginatedResponse<Combo>> => {
    const UrlBase = mode === "server" ? process.env.API_BASE_URL : "/api";
    let requestInit: RequestInit = { method: "GET", next: { revalidate: 0 } };

    let queryParams: string[] = [];
    if (query.search) queryParams.push(`search=${query.search}`);
    if (query.page) queryParams.push(`page=${query.page}`);
    if (query.pp) queryParams.push(`pp=${query.pp}`);
    if (query.sort_type) queryParams.push(`sort_type=${query.sort_type}`);
    if (query.sort) queryParams.push(`sort=${query.sort}`);

    if (mode === "server") requestInit = await addServerHeaders(requestInit);

    const R = await fetch(`${UrlBase}/combo/with-pagination?${queryParams.join("&")}`, requestInit)
        .then((response) => response)
        .catch((error) => {
            console.error({ error });
            return new Response(error, { status: 500, statusText: "Internal Error" });
        });

    if (R.status >= 400) {
        console.error({ url: R.url, status: R.status, statusText: R.statusText });
        throw Error(`Couldn't get the combos`, { cause: R.status });
    }

    return (await R.json().catch((e) => {})) || [];
});

export const getSingleCombo = cache(async (mode: "server" | "client", comboId: string): Promise<Combo> => {
    const UrlBase = mode === "server" ? process.env.API_BASE_URL : "/api";
    let requestInit: RequestInit = { method: "GET", next: { revalidate: 0 } };

    if (mode === "server") requestInit = await addServerHeaders(requestInit);

    const R = await fetch(`${UrlBase}/combo/by-id/${comboId}`, requestInit)
        .then((response) => response)
        .catch((error) => {
            console.error({ error });
            return new Response(error, { status: 500, statusText: "Internal Error" });
        });

    if (R.status >= 400) {
        console.error({ url: R.url, status: R.status, statusText: R.statusText });
        throw Error(`Couldn't get the combos`, { cause: R.status });
    }

    return (await R.json().catch((e) => {})) || undefined;
});

export const reorderCombos = cache(async (body: Combo[]): Promise<void> => {
    let requestInit: RequestInit = {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
    };

    const R = await fetch(`/api/combo/reorder`, requestInit)
        .then((response) => response)
        .catch((error) => new Response(error, { status: 500, statusText: "Internal Error" }));

    if (R.status >= 400) {
        console.error({ url: R.url, status: R.status, statusText: R.statusText });
        throw Error(`Couldn't sort the combos`, { cause: R.status });
    }
});

export const deleteSingleCombo = cache(async (mode: "server" | "client", comboId: string): Promise<void> => {
    const UrlBase = mode === "server" ? process.env.API_BASE_URL : "/api";
    let requestInit: RequestInit = { method: "DELETE", next: { revalidate: 0 } };

    if (mode === "server") requestInit = await addServerHeaders(requestInit);

    const R = await fetch(`${UrlBase}/combo/${comboId}`, requestInit)
        .then((response) => response)
        .catch((error) => {
            console.error({ error });
            return new Response(error, { status: 500, statusText: "Internal Error" });
        });

    if (R.status >= 400) {
        console.error({ url: R.url, status: R.status, statusText: R.statusText });
        throw Error(`Couldn't delete the combos`, { cause: R.status });
    }

    return (await R.json().catch((e) => {})) || undefined;
});
