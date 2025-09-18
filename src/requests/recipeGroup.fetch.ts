import { cache } from "react";
import { PaginatedResponse, QueryParam } from "@/interfaces/request.interface";
import { addServerHeaders } from "@/lib/utils.server";

export interface RecipeGroup {
    id: string;

    name: string;
    shownTitle: string;
    description?: string;
    unit: string;

    items: Array<{ itemId: string; name: string; price: number }>;
    defaultItem?: string;

    maxNumber: number;
    minNumber: number;
}

export const getRecipeGroupsList = cache(async (mode: "server" | "client", query: QueryParam = {}): Promise<PaginatedResponse<RecipeGroup>> => {
    const UrlBase = mode === "server" ? process.env.API_BASE_URL : "/api";
    let requestInit: RequestInit = { method: "GET", next: { revalidate: 0 } };

    let queryParams: string[] = [];
    if (query.search) queryParams.push(`search=${query.search}`);
    if (query.page) queryParams.push(`page=${query.page}`);
    if (query.pp) queryParams.push(`pp=${query.pp}`);
    if (query.sort_type) queryParams.push(`sort_type=${query.sort_type}`);
    if (query.sort) queryParams.push(`sort=${query.sort}`);

    if (mode === "server") requestInit = await addServerHeaders(requestInit);

    const R = await fetch(`${UrlBase}/recipe-group/with-pagination?${queryParams.join("&")}`, requestInit)
        .then((response) => response)
        .catch((error) => {
            console.error({ error });
            return new Response(error, { status: 500, statusText: "Internal Error" });
        });

    if (R.status >= 400) {
        console.error({ url: R.url, status: R.status, statusText: R.statusText });
        throw Error(`Couldn't get the recipe groups`, { cause: R.status });
    }

    return (await R.json().catch((e) => {})) || [];
});

export const getSingleRecipeGroup = cache(async (mode: "server" | "client", recipeGroupId: string): Promise<RecipeGroup> => {
    const UrlBase = mode === "server" ? process.env.API_BASE_URL : "/api";
    let requestInit: RequestInit = { method: "GET", next: { revalidate: 0 } };

    if (mode === "server") requestInit = await addServerHeaders(requestInit);

    const R = await fetch(`${UrlBase}/recipe-group/by-id/${recipeGroupId}`, requestInit)
        .then((response) => response)
        .catch((error) => {
            console.error({ error });
            return new Response(error, { status: 500, statusText: "Internal Error" });
        });

    if (R.status >= 400) {
        console.error({ url: R.url, status: R.status, statusText: R.statusText });
        throw Error(`Couldn't get the recipe groups`, { cause: R.status });
    }

    return (await R.json().catch((e) => {})) || undefined;
});

export const deleteSingleRecipeGroup = cache(async (mode: "server" | "client", recipeGroupId: string): Promise<void> => {
    const UrlBase = mode === "server" ? process.env.API_BASE_URL : "/api";
    let requestInit: RequestInit = { method: "DELETE", next: { revalidate: 0 } };

    if (mode === "server") requestInit = await addServerHeaders(requestInit);

    const R = await fetch(`${UrlBase}/recipe-group/${recipeGroupId}`, requestInit)
        .then((response) => response)
        .catch((error) => {
            console.error({ error });
            return new Response(error, { status: 500, statusText: "Internal Error" });
        });

    if (R.status >= 400) {
        console.error({ url: R.url, status: R.status, statusText: R.statusText });
        throw Error(`Couldn't delete the recipe groups`, { cause: R.status });
    }

    return (await R.json().catch((e) => {})) || undefined;
});
