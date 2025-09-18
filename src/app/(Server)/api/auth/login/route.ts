import { _GD } from "@/lib/utils.server";
import { NextRequest, NextResponse } from "next/server";

export const POST = async (request: NextRequest) => {
    request.nextUrl.pathname = "/admin-auth/login";

    const response = await _GD(request, { params: { slug: "" } });
    if (response.status >= 400) return response;

    const responseData = await response.json();
    const TOKEN: string = responseData.token;

    const res = new NextResponse(null);
    res.cookies.set("AdminAuthToken", TOKEN, {
        path: "/",
        secure: process.env.SECURE_COOKIES === "true",
        httpOnly: true,
        sameSite: "lax",
        maxAge: parseInt(process.env.AUTH_TOKEN_EXPIRE_TIME_IN_SECONDS || "0"),
        expires: new Date(Date.now() + parseInt(process.env.AUTH_TOKEN_EXPIRE_TIME_IN_SECONDS || "0") * 1000),
    });

    return res;
};
