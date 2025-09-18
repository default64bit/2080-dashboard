import { addServerHeaders } from "@/lib/utils.server";
import { cache } from "react";

export interface Admin {
    firstName: string;
    lastName: string;
    phone: string;
    role: { name: string; permissions: string[] };
}

export const getLoggedAdminInfo = cache(async (mode: "server" | "client"): Promise<Admin> => {
    const UrlBase = mode === "server" ? process.env.API_BASE_URL : "/api";
    let requestInit: RequestInit = { method: "GET", next: { revalidate: 10 } };

    if (mode === "server") requestInit = await addServerHeaders(requestInit);

    const R = await fetch(`${UrlBase}/admin/info`, requestInit)
        .then((response) => response)
        .catch((error) => {
            console.error({ error });
            return new Response(error, { status: 500, statusText: "Internal Error" });
        });

    if (R.status >= 400) {
        console.error({ url: R.url, status: R.status, statusText: R.statusText });
        throw Error(`Couldn't get admin info`, { cause: R.status });
    }

    return (await R.json().catch((e) => {})) || [];
});
