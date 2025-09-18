import { cache } from "react";
import { PaginatedResponse, QueryParam } from "@/interfaces/request.interface";
import { addServerHeaders } from "@/lib/utils.server";

export interface Branch {
    id: string;
    name: string;
    slug: string;
    hidden: boolean;
    location: { lat: number; lng: number; z: number };
    address: string;
    tellphone: string;
    orderableTypes: Array<"dine-in" | "take-away" | "delivery" | "branch-locals-delivery">;
    startTime: string;
    endTime: string;
    createdAt: Date;
}

export const getBranchesList = cache(async (mode: "server" | "client", query: QueryParam = {}): Promise<PaginatedResponse<Branch>> => {
    const UrlBase = mode === "server" ? process.env.API_BASE_URL : "/api";
    let requestInit: RequestInit = { method: "GET", next: { revalidate: 0 } };

    let queryParams: string[] = [];
    if (query.search) queryParams.push(`search=${query.search}`);
    if (query.page) queryParams.push(`page=${query.page}`);
    if (query.pp) queryParams.push(`pp=${query.pp}`);
    if (query.sort_type) queryParams.push(`sort_type=${query.sort_type}`);
    if (query.sort) queryParams.push(`sort=${query.sort}`);

    if (mode === "server") requestInit = await addServerHeaders(requestInit);

    const R = await fetch(`${UrlBase}/branch/with-pagination?${queryParams.join("&")}`, requestInit)
        .then((response) => response)
        .catch((error) => {
            console.error({ error });
            return new Response(error, { status: 500, statusText: "Internal Error" });
        });

    if (R.status >= 400) {
        console.error({ url: R.url, status: R.status, statusText: R.statusText });
        throw Error(`Couldn't get the branches`, { cause: R.status });
    }

    return (await R.json().catch((e) => {})) || [];
});

export const getSingleBranch = cache(async (mode: "server" | "client", branchId: string): Promise<Branch> => {
    const UrlBase = mode === "server" ? process.env.API_BASE_URL : "/api";
    let requestInit: RequestInit = { method: "GET", next: { revalidate: 0 } };

    if (mode === "server") requestInit = await addServerHeaders(requestInit);

    const R = await fetch(`${UrlBase}/branch/by-id/${branchId}`, requestInit)
        .then((response) => response)
        .catch((error) => {
            console.error({ error });
            return new Response(error, { status: 500, statusText: "Internal Error" });
        });

    if (R.status >= 400) {
        console.error({ url: R.url, status: R.status, statusText: R.statusText });
        throw Error(`Couldn't get the branch`, { cause: R.status });
    }

    return (await R.json().catch((e) => {})) || undefined;
});
