import http from "http";
import https from "https";
import { NextRequest, NextResponse } from "next/server";

const getFile = (request: NextRequest, protocol: typeof https | typeof http, baseUrl: string): Promise<http.IncomingMessage> => {
    const headers: any = { ...request.headers };
    return new Promise(async (resolve, reject) => {
        protocol.get(`${baseUrl}${request.nextUrl.pathname}`, { headers: headers }, (response) => {
            if (response.statusCode && response.statusCode >= 200 && response.statusCode < 400) {
                resolve(response);
            } else reject(response.statusCode);
        });
    });
};

export const GET = async (request: NextRequest, { params }: any) => {
    const baseUrl = process.env.API_BASE_URL || "";
    const protocol = baseUrl.includes("https://") ? https : http;

    const data: any = await getFile(request, protocol, baseUrl).catch((e) => null);

    const response = new NextResponse(data);
    // const cacheAge = 60 * 60 * 24 * 15; // 15 days
    // response.headers.append("cache-control", `public, max-age=${cacheAge}, s-maxage=${cacheAge}`);

    return response;
};
