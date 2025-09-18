"use client";
import { AdminContext } from "@/providers/AdminContext.provider";
import { Admin } from "@/requests/admin.fetch";
import { useContext, useEffect } from "react";

const ProvidersFiller = ({ data }: { data: { loggedAdminInfo: Admin | undefined } }) => {
    const admin = useContext(AdminContext);

    useEffect(() => {
        if (data.loggedAdminInfo) admin.dispatch({ type: "setAdmin", admin: data.loggedAdminInfo });
    }, [admin, data.loggedAdminInfo]);

    return <></>;
};

export default ProvidersFiller;
