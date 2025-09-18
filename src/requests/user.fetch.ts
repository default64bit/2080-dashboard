import { cache } from "react";
import { PaginatedResponse, QueryParam } from "@/interfaces/request.interface";
import { addServerHeaders } from "@/lib/utils.server";

export interface User {
    id: string;

    type: "user" | "branch";
    phone: string;
    password: string;

    firstName: string;
    lastName: string;

    walletBalance: number;

    clubScoreBalance: number;
    club: {
        groups: CustomerClubGroup[];
        level: "bronze" | "silver" | "gold" | "platinum";
    };
    createdAt: Date;
}

export interface CustomerClubGroup {
    id: string;
    name: string;
    displayName: string;

    discountPercent: number;
    maxDiscountAmount: number;
    maxAllowedUse: number;

    createdAt: Date;
}

export const getUsersList = cache(async (mode: "server" | "client", query: QueryParam = {}): Promise<PaginatedResponse<User>> => {
    const UrlBase = mode === "server" ? process.env.API_BASE_URL : "/api";
    let requestInit: RequestInit = { method: "GET", next: { revalidate: 0 } };

    let queryParams: string[] = [];
    if (query.search) queryParams.push(`search=${query.search}`);
    if (query.page) queryParams.push(`page=${query.page}`);
    if (query.pp) queryParams.push(`pp=${query.pp}`);
    if (query.sort_type) queryParams.push(`sort_type=${query.sort_type}`);
    if (query.sort) queryParams.push(`sort=${query.sort}`);

    if (mode === "server") requestInit = await addServerHeaders(requestInit);

    const R = await fetch(`${UrlBase}/users/with-pagination?${queryParams.join("&")}`, requestInit)
        .then((response) => response)
        .catch((error) => {
            console.error({ error });
            return new Response(error, { status: 500, statusText: "Internal Error" });
        });

    if (R.status >= 400) {
        console.error({ url: R.url, status: R.status, statusText: R.statusText });
        throw Error(`Couldn't get the users`, { cause: R.status });
    }

    return (await R.json().catch((e) => {})) || [];
});

export const getSingleUser = cache(async (mode: "server" | "client", userId: string): Promise<User> => {
    const UrlBase = mode === "server" ? process.env.API_BASE_URL : "/api";
    let requestInit: RequestInit = { method: "GET", next: { revalidate: 0 } };

    if (mode === "server") requestInit = await addServerHeaders(requestInit);

    const R = await fetch(`${UrlBase}/users/by-id/${userId}`, requestInit)
        .then((response) => response)
        .catch((error) => {
            console.error({ error });
            return new Response(error, { status: 500, statusText: "Internal Error" });
        });

    if (R.status >= 400) {
        console.error({ url: R.url, status: R.status, statusText: R.statusText });
        throw Error(`Couldn't get the user`, { cause: R.status });
    }

    return (await R.json().catch((e) => {})) || undefined;
});

export const deleteSingleUser = cache(async (mode: "server" | "client", userId: string): Promise<void> => {
    const UrlBase = mode === "server" ? process.env.API_BASE_URL : "/api";
    let requestInit: RequestInit = { method: "DELETE", next: { revalidate: 0 } };

    if (mode === "server") requestInit = await addServerHeaders(requestInit);

    const R = await fetch(`${UrlBase}/users/${userId}`, requestInit)
        .then((response) => response)
        .catch((error) => {
            console.error({ error });
            return new Response(error, { status: 500, statusText: "Internal Error" });
        });

    if (R.status >= 400) {
        console.error({ url: R.url, status: R.status, statusText: R.statusText });
        throw Error(`Couldn't delete the user`, { cause: R.status });
    }

    return (await R.json().catch((e) => {})) || undefined;
});
