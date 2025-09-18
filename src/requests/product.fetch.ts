import { cache } from "react";
import { Category } from "./category.fetch";
import { PaginatedResponse, QueryParam } from "@/interfaces/request.interface";
import { Image } from "@/interfaces/image.interface";
import { addServerHeaders } from "@/lib/utils.server";

export interface Product {
    id: string;
    slug: string;
    name: string;
    description: string;
    hidden: boolean;
    addToCart: boolean;
    priority: number;
    singleSize: boolean;
    stock: { size: string; value: number | string }[];
    price: { size: string; value: number | string }[];
    calories: { size: string; value: number | string }[];
    sizeHiddenStates: { size: string; hidden: boolean }[];

    recipeGroups: string[];
    images: {
        mainImage: Image;
        menuImage: Image;
    };
    // branches: Branch[];
    category: Category;
}

// export interface DefaultRecipe {
//     name: string;
//     slug?: string;
//     value: string;
//     options: string;
// }

export const getProductsList = cache(async (mode: "server" | "client", query: QueryParam = {}): Promise<PaginatedResponse<Product>> => {
    const UrlBase = mode === "server" ? process.env.API_BASE_URL : "/api";
    let requestInit: RequestInit = { method: "GET", next: { revalidate: 0 } };

    let queryParams: string[] = [];
    if (query.search) queryParams.push(`search=${query.search}`);
    if (query.page) queryParams.push(`page=${query.page}`);
    if (query.pp) queryParams.push(`pp=${query.pp}`);
    if (query.sort_type) queryParams.push(`sort_type=${query.sort_type}`);
    if (query.sort) queryParams.push(`sort=${query.sort}`);
    if (query.extraParams?.categoryFilter && query.extraParams?.categoryFilter !== "all") {
        queryParams.push(`categoryFilter=${query.extraParams?.categoryFilter}`);
    }

    if (mode === "server") requestInit = await addServerHeaders(requestInit);

    const R = await fetch(`${UrlBase}/product/with-pagination?${queryParams.join("&")}`, requestInit)
        .then((response) => response)
        .catch((error) => {
            console.error({ error });
            return new Response(error, { status: 500, statusText: "Internal Error" });
        });

    if (R.status >= 400) {
        console.error({ url: R.url, status: R.status, statusText: R.statusText });
        throw Error(`Couldn't get the products`, { cause: R.status });
    }

    return (await R.json().catch((e) => {})) || [];
});

export const getAllProducts = cache(async (mode: "server" | "client"): Promise<Product[]> => {
    const UrlBase = mode === "server" ? process.env.API_BASE_URL : "/api";
    let requestInit: RequestInit = { method: "GET", next: { revalidate: 0 } };

    if (mode === "server") requestInit = await addServerHeaders(requestInit);

    const R = await fetch(`${UrlBase}/product/`, requestInit)
        .then((response) => response)
        .catch((error) => {
            console.error({ error });
            return new Response(error, { status: 500, statusText: "Internal Error" });
        });

    if (R.status >= 400) {
        console.error({ url: R.url, status: R.status, statusText: R.statusText });
        throw Error(`Couldn't get the products`, { cause: R.status });
    }

    return (await R.json().catch((e) => {})) || [];
});

export const getSingleProduct = cache(async (mode: "server" | "client", productId: string): Promise<Product> => {
    const UrlBase = mode === "server" ? process.env.API_BASE_URL : "/api";
    let requestInit: RequestInit = { method: "GET", next: { revalidate: 0 } };

    if (mode === "server") requestInit = await addServerHeaders(requestInit);

    const R = await fetch(`${UrlBase}/product/by-id/${productId}`, requestInit)
        .then((response) => response)
        .catch((error) => {
            console.error({ error });
            return new Response(error, { status: 500, statusText: "Internal Error" });
        });

    if (R.status >= 400) {
        console.error({ url: R.url, status: R.status, statusText: R.statusText });
        throw Error(`Couldn't get the products`, { cause: R.status });
    }

    return (await R.json().catch((e) => {})) || undefined;
});

export const reorderProducts = cache(async (body: Product[]): Promise<void> => {
    let requestInit: RequestInit = {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
    };

    const R = await fetch(`/api/product/reorder`, requestInit)
        .then((response) => response)
        .catch((error) => new Response(error, { status: 500, statusText: "Internal Error" }));

    if (R.status >= 400) {
        console.error({ url: R.url, status: R.status, statusText: R.statusText });
        throw Error(`Couldn't sort the products`, { cause: R.status });
    }
});

export const deleteSingleProduct = cache(async (mode: "server" | "client", productId: string): Promise<void> => {
    const UrlBase = mode === "server" ? process.env.API_BASE_URL : "/api";
    let requestInit: RequestInit = { method: "DELETE", next: { revalidate: 0 } };

    if (mode === "server") requestInit = await addServerHeaders(requestInit);

    const R = await fetch(`${UrlBase}/product/${productId}`, requestInit)
        .then((response) => response)
        .catch((error) => {
            console.error({ error });
            return new Response(error, { status: 500, statusText: "Internal Error" });
        });

    if (R.status >= 400) {
        console.error({ url: R.url, status: R.status, statusText: R.statusText });
        throw Error(`Couldn't delete the products`, { cause: R.status });
    }

    return (await R.json().catch((e) => {})) || undefined;
});
