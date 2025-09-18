import { cache } from "react";
import { PaginatedResponse, QueryParam } from "@/interfaces/request.interface";
import { addServerHeaders } from "@/lib/utils.server";

export interface RecipeItem {
    id: string;

    name: string;
    description?: string;
}

export const getRecipeItemsList = cache(async (mode: "server" | "client", query: QueryParam = {}): Promise<PaginatedResponse<RecipeItem>> => {
    const UrlBase = mode === "server" ? process.env.API_BASE_URL : "/api";
    let requestInit: RequestInit = { method: "GET", next: { revalidate: 0 } };

    let queryParams: string[] = [];
    if (query.search) queryParams.push(`search=${query.search}`);
    if (query.page) queryParams.push(`page=${query.page}`);
    if (query.pp) queryParams.push(`pp=${query.pp}`);
    if (query.sort_type) queryParams.push(`sort_type=${query.sort_type}`);
    if (query.sort) queryParams.push(`sort=${query.sort}`);

    if (mode === "server") requestInit = await addServerHeaders(requestInit);

    const R = await fetch(`${UrlBase}/recipe-item/with-pagination?${queryParams.join("&")}`, requestInit)
        .then((response) => response)
        .catch((error) => {
            console.error({ error });
            return new Response(error, { status: 500, statusText: "Internal Error" });
        });

    if (R.status >= 400) {
        console.error({ url: R.url, status: R.status, statusText: R.statusText });
        throw Error(`Couldn't get the recipe items`, { cause: R.status });
    }

    return (await R.json().catch((e) => {})) || [];
});

export const getSingleRecipeItem = cache(async (mode: "server" | "client", recipeItemId: string): Promise<RecipeItem> => {
    const UrlBase = mode === "server" ? process.env.API_BASE_URL : "/api";
    let requestInit: RequestInit = { method: "GET", next: { revalidate: 0 } };

    if (mode === "server") requestInit = await addServerHeaders(requestInit);

    const R = await fetch(`${UrlBase}/recipe-item/by-id/${recipeItemId}`, requestInit)
        .then((response) => response)
        .catch((error) => {
            console.error({ error });
            return new Response(error, { status: 500, statusText: "Internal Error" });
        });

    if (R.status >= 400) {
        console.error({ url: R.url, status: R.status, statusText: R.statusText });
        throw Error(`Couldn't get the recipe item`, { cause: R.status });
    }

    return (await R.json().catch((e) => {})) || undefined;
});

export const deleteSingleRecipeItem = cache(async (mode: "server" | "client", recipeItemId: string): Promise<void> => {
    const UrlBase = mode === "server" ? process.env.API_BASE_URL : "/api";
    let requestInit: RequestInit = { method: "DELETE", next: { revalidate: 0 } };

    if (mode === "server") requestInit = await addServerHeaders(requestInit);

    const R = await fetch(`${UrlBase}/recipe-item/${recipeItemId}`, requestInit)
        .then((response) => response)
        .catch((error) => {
            console.error({ error });
            return new Response(error, { status: 500, statusText: "Internal Error" });
        });

    if (R.status >= 400) {
        console.error({ url: R.url, status: R.status, statusText: R.statusText });
        throw Error(`Couldn't delete the recipe item`, { cause: R.status });
    }

    return (await R.json().catch((e) => {})) || undefined;
});
