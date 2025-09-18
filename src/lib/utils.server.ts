import { NextRequest, NextResponse } from "next/server";

export const _GD = async (request: NextRequest, { params }: { params: { slug: string } }): Promise<Response> => {
    // const host: string = `${request.nextUrl.protocol}//${request.headers.get("host")}`;
    // const origin: string = request.headers.get("origin")?.toString() || "";

    // if (host !== origin) {
    //     return new NextResponse("Not Valid", { status: 419 });
    // }

    const arrBuffer = await request
        .arrayBuffer()
        .then((b) => b)
        .catch((e) => console.error(e));
    const data = arrBuffer || null;

    const headers = new Headers();
    // const headers = request.headers;
    // headers.delete("content-length");
    // headers.delete("host");
    headers.set("content-type", request.headers.get("content-type") || "");
    headers.set("accept", "application/json");
    headers.set("x-forwarded-for", request.ip || request.headers.get("x-forwarded-for") || "");
    // headers.set("serversecret", process.env.SERVER_SECRET || "");
    // headers.set("tt", Date.now().toString());

    // set Authorization header if there is any
    headers.set("Admin-Authorization", `Bearer ${request.cookies.get("AdminAuthToken")?.value}`);

    const url = `${process.env.API_BASE_URL}${request.nextUrl.pathname}${request.nextUrl.search}`.replaceAll("/api/", "/");
    let res = await fetch(url, {
        method: request.method,
        body: request.method === "GET" ? null : data,
        headers: headers,
    })
        .then((response) => response)
        .catch((error) => {
            console.error({ error });
            return new Response(error, { status: 500, statusText: "Internal Error" });
        });

    if (res.status >= 500) {
        console.error({ status: res.status, statusText: res.statusText, err: await res.text() });
        return new Response(null, { status: 500, statusText: "Internal Server Error" });
    }

    return res;
};

export const addServerHeaders = async (requestInit: RequestInit): Promise<RequestInit> => {
    const { cookies: Cookies } = await import("next/headers");
    const AuthToken: string = Cookies().get("AdminAuthToken")?.value || "";

    let headers: any = { Accept: "application/json" };
    headers["Admin-Authorization"] = `Bearer ${AuthToken}`;
    // headers["serversecret"] = process.env.SERVER_SECRET || "";
    // headers["tt"] = Date.now().toString();

    requestInit.headers = headers;
    return requestInit;
};
