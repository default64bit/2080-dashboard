import { Image } from "@/interfaces/image.interface";
import { sleep } from "@/lib/utils";
import { addServerHeaders } from "@/lib/utils.server";
import { cache } from "react";
import { Product } from "./product.fetch";

export interface Category {
    id: string;
    image: Image;
    parentId?: string | null;
    parent?: Category;
    subCategories?: Category[];
    layer: number;
    name: string;
    slug: string;
    hidden: boolean;
    priority: number;
    products: Product[];
}

export interface reorderCategoriesBody {
    id: string;
    subCategories?: reorderCategoriesBody[] | [];
    priority: number;
}

export const getCategoriesList = cache(async (mode: "server" | "client"): Promise<Category[]> => {
    const UrlBase = mode === "server" ? process.env.API_BASE_URL : "/api";
    let requestInit: RequestInit = { method: "GET", next: { revalidate: 0 } };
    let queryParams: string = ``;

    if (mode === "server") requestInit = await addServerHeaders(requestInit);

    const R = await fetch(`${UrlBase}/category?${queryParams}`, requestInit)
        .then((response) => response)
        .catch((error) => {
            console.error({ error });
            return new Response(error, { status: 500, statusText: "Internal Error" });
        });

    if (R.status >= 400) {
        console.error({ url: R.url, status: R.status, statusText: R.statusText });
        throw Error(`Couldn't get the categories`, { cause: R.status });
    }

    return (await R.json().catch((e) => {})) || [];
});

export const getLvl3Categories = cache(async (mode: "server" | "client"): Promise<Category[]> => {
    const UrlBase = mode === "server" ? process.env.API_BASE_URL : "/api";
    let requestInit: RequestInit = { method: "GET", next: { revalidate: 0 } };
    let queryParams: string = ``;

    if (mode === "server") requestInit = await addServerHeaders(requestInit);

    const R = await fetch(`${UrlBase}/category/lvl3?${queryParams}`, requestInit)
        .then((response) => response)
        .catch((error) => {
            console.error({ error });
            return new Response(error, { status: 500, statusText: "Internal Error" });
        });

    if (R.status >= 400) {
        console.error({ url: R.url, status: R.status, statusText: R.statusText });
        throw Error(`Couldn't get the categories`, { cause: R.status });
    }

    return (await R.json().catch((e) => {})) || [];
});

export const getSingleCategory = cache(async (mode: "server" | "client", categoryId: string): Promise<Category> => {
    const UrlBase = mode === "server" ? process.env.API_BASE_URL : "/api";
    let requestInit: RequestInit = { method: "GET", next: { revalidate: 0 } };

    if (mode === "server") requestInit = await addServerHeaders(requestInit);

    const R = await fetch(`${UrlBase}/category/by-id/${categoryId}`, requestInit)
        .then((response) => response)
        .catch((error) => {
            console.error({ error });
            return new Response(error, { status: 500, statusText: "Internal Error" });
        });

    if (R.status >= 400) {
        console.error({ url: R.url, status: R.status, statusText: R.statusText });
        throw Error(`Couldn't get the categories`, { cause: R.status });
    }

    return (await R.json().catch((e) => {})) || undefined;
});

export const reorderCategories = cache(async (body: reorderCategoriesBody[]): Promise<void> => {
    let requestInit: RequestInit = {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
    };

    const R = await fetch(`/api/category/reorder`, requestInit)
        .then((response) => response)
        .catch((error) => new Response(error, { status: 500, statusText: "Internal Error" }));

    if (R.status >= 400) {
        console.error({ url: R.url, status: R.status, statusText: R.statusText });
        throw Error(`Couldn't sort the categories`, { cause: R.status });
    }
});

export const deleteSingleCategory = cache(async (mode: "server" | "client", categoryId: string): Promise<void> => {
    const UrlBase = mode === "server" ? process.env.API_BASE_URL : "/api";
    let requestInit: RequestInit = { method: "DELETE", next: { revalidate: 0 } };

    if (mode === "server") requestInit = await addServerHeaders(requestInit);

    const R = await fetch(`${UrlBase}/category/${categoryId}`, requestInit)
        .then((response) => response)
        .catch((error) => {
            console.error({ error });
            return new Response(error, { status: 500, statusText: "Internal Error" });
        });

    if (R.status >= 400) {
        console.error({ url: R.url, status: R.status, statusText: R.statusText });
        throw Error(`Couldn't delete the category`, { cause: R.status });
    }

    return (await R.json().catch((e) => {})) || undefined;
});
