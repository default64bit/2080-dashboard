import { NextRequest, NextResponse } from "next/server";

export const POST = async (req: NextRequest) => {
    const res = new NextResponse(null);
    res.cookies.delete("AdminAuthToken");
    return res;
};
