import { addServerHeaders } from "@/lib/utils.server";
import { cache } from "react";

export interface Size {
    id: string;
    icon: string;
    slug: string;
    name: string;
    order: number;
    volume: string;
}

export const getAllSizes = cache(async (mode: "server" | "client"): Promise<Size[]> => {
    const UrlBase = mode === "server" ? process.env.API_BASE_URL : "/api";
    let requestInit: RequestInit = { method: "GET", next: { revalidate: 0 } };

    if (mode === "server") requestInit = await addServerHeaders(requestInit);

    const R = await fetch(`${UrlBase}/size/`, requestInit)
        .then((response) => response)
        .catch((error) => {
            console.error({ error });
            return new Response(error, { status: 500, statusText: "Internal Error" });
        });

    if (R.status >= 400) {
        console.error({ url: R.url, status: R.status, statusText: R.statusText });
        throw Error(`Couldn't get the sizes`, { cause: R.status });
    }

    return (await R.json().catch((e) => {})) || [];
});
