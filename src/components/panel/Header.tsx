"use client";
import { useContext, useEffect } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "../shadcn/Avatar";
import { AdminContext } from "@/providers/AdminContext.provider";
import { getLoggedAdminInfo } from "@/requests/admin.fetch";
import { TbUser } from "react-icons/tb";

const Header = () => {
    const admin = useContext(AdminContext);

    return (
        <header className="flex items-center justify-between w-full min-h-14 p-3 py-3 bg-gradient-to-b from-neutral-300 to-white  shrink-0">
            <div className="flex items-center gap-2 mt-auto" dir="ltr"></div>
            <div className="flex items-center gap-2">
                <Avatar className="w-8 h-8">
                    {/* <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" /> */}
                    <AvatarFallback className="bg-green-800/70 text-background shadow-md">
                        <TbUser />
                    </AvatarFallback>
                </Avatar>
                <b>{`${admin.value.firstName} ${admin.value.lastName}`}</b>
            </div>
        </header>
    );
};

export default Header;
