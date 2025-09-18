"use client";
import "./SideMenu.css";
import { Button } from "@/components/shadcn/Button";
import Link from "next/link";
import Image from "next/image";
import { useContext, useEffect } from "react";
import { TbLayoutDashboard, TbUsers, TbCoffee, TbBuildingBank, TbBinaryTree, TbAd2, TbDoorExit, TbCircles, TbBoxMultiple, TbIceCream2 } from "react-icons/tb";
import { signal } from "@preact/signals-react";
import { useSignals } from "@preact/signals-react/runtime";
import { usePathname } from "next/navigation";
import { Separator } from "../shadcn/Seperator";
import { checkPermissions } from "@/lib/utils";
import { AdminContext } from "@/providers/AdminContext.provider";

const open = signal<boolean | null>(true);

const SideMenu = () => {
    useSignals();
    const pathname = usePathname();
    const admin = useContext(AdminContext);

    const resizeHandler = (event: UIEvent) => {
        if (window.innerWidth < 768) {
            if (open.value) open.value = false;
            else open.value = open.value;
        }
    };

    const logout = async () => {
        const R = await fetch("/api/auth/logout", { method: "POST" });
        if (!R.ok) return;
        window.location.reload();
    };

    useEffect(() => {
        if (window.innerWidth > 768) open.value = true;
        window.addEventListener("resize", resizeHandler);

        return () => {
            window.removeEventListener("resize", resizeHandler);
        };
    }, []);

    return (
        <>
            <div
                className={`backdrop absolute inset-0 inline-block md:hidden bg-black z-10 transition-all duration-500 ${
                    open.value ? "opacity-40" : "pointer-events-none opacity-0"
                }`}
                onClick={() => (open.value = false)}
            ></div>
            <aside
                className={`absolute md:relative flex flex-col h-[100svh] max-h-full bg-neutral-800 text-background border-e z-20 transition-all duration-300 shrink-0`}
                data-open={open.value ? "true" : "false"}
            >
                <Button
                    className="absolute top-1.5 md:top-2 -end-8 flex flex-col items-center justify-center w-6 p-1 opacity-40 hover:opacity-100 transition-all cursor-pointer group"
                    variant="ghost"
                    onClick={() => (open.value = !open.value)}
                >
                    <span
                        className={`inline-block w-1 h-3.5 bg-foreground rounded-full -mb-0.5 transition-all ${
                            !open.value ? "rotate-[20deg]" : "group-hover:-rotate-[20deg]"
                        }`}
                    ></span>
                    <span
                        className={`inline-block w-1 h-3.5 bg-foreground rounded-full -mt-0.5 transition-all ${
                            !open.value ? "-rotate-[20deg]" : "group-hover:rotate-[20deg]"
                        }`}
                    ></span>
                </Button>
                <nav className="flex flex-col w-full h-full overflow-auto">
                    <div className="flex flex-col gap-4 w-full h-full min-w-full">
                        <div className="flex items-center justify-between gap-4 w-full p-8 pb-2 shrink-0">
                            <div className="relative flex items-center justify-center gap-3 w-full isolate">
                                <div className="absolute -top-1 w-full h-14 bg-neutral-800 rounded-md z-[-1]"></div>
                                <Image className="!relative !w-24 !h-auto border-4 p-4 rounded-xl invert" src="/images/logo-1.svg" fill alt="logo" />
                                {/* <Image className="" src="/images/2080-cafe.svg" width={99} height={30} alt="2080 cafe" /> */}
                            </div>
                        </div>
                        <ul className="flex flex-col gap-3.5 h-full max-h-full p-4">
                            <li>
                                <Button
                                    className={`flex items-center justify-start px-5 py-6 hover:bg-border/15 ${pathname === `/` ? "bg-border/10" : ""}`}
                                    variant="ghost"
                                    asChild
                                >
                                    <Link className="flex gap-2 w-full hover:text-background" href="/">
                                        <TbLayoutDashboard size="1.45rem" />
                                        <span>داشبورد</span>
                                    </Link>
                                </Button>
                            </li>
                            <Separator className="opacity-20 w-full mx-auto" />
                            {checkPermissions(["admin.orders.view"], admin.value) && (
                                <li>
                                    <Button
                                        className={`flex items-center justify-start px-5 py-6 hover:bg-border/15 ${pathname === `/orders` ? "bg-border/10" : ""}`}
                                        variant="ghost"
                                        asChild
                                    >
                                        <Link className="flex gap-2 w-full hover:text-background" href="/orders">
                                            <TbAd2 size="1.45rem" />
                                            <span>سفارشات</span>
                                            <div className="relative flex items-center justify-center ms-auto">
                                                <span className="w-3 aspect-square rounded-full bg-emerald-300"></span>
                                                <span className="absolute w-6 aspect-square rounded-full bg-emerald-300 animate-ping"></span>
                                            </div>
                                        </Link>
                                    </Button>
                                </li>
                            )}
                            <Separator className="opacity-20 w-full mx-auto" />
                            {checkPermissions(["admin.users.view"], admin.value) && (
                                <li>
                                    <Button
                                        className={`flex items-center justify-start px-5 py-6 hover:bg-border/15 ${pathname === `/users` ? "bg-border/10" : ""}`}
                                        variant="ghost"
                                        asChild
                                    >
                                        <Link className="flex gap-2 w-full hover:text-background" href="/users">
                                            <TbUsers size="1.45rem" />
                                            <span>کاربران</span>
                                        </Link>
                                    </Button>
                                </li>
                            )}
                            {checkPermissions(["admin.products.view"], admin.value) && (
                                <li>
                                    <Button
                                        className={`flex items-center justify-start px-5 py-6 hover:bg-border/15 ${pathname === `/products` ? "bg-border/10" : ""}`}
                                        variant="ghost"
                                        asChild
                                    >
                                        <Link className="flex gap-2 w-full hover:text-background" href="/products">
                                            <TbCoffee size="1.45rem" />
                                            <span>محصولات</span>
                                        </Link>
                                    </Button>
                                </li>
                            )}
                            {checkPermissions(["admin.products.view"], admin.value) && (
                                <li>
                                    <Button
                                        className={`flex items-center justify-start px-5 py-6 hover:bg-border/15 ${pathname === `/combos` ? "bg-border/10" : ""}`}
                                        variant="ghost"
                                        asChild
                                    >
                                        <Link className="flex gap-2 w-full hover:text-background" href="/combos">
                                            <TbBoxMultiple size="1.45rem" />
                                            <span>کمبو محصولات</span>
                                        </Link>
                                    </Button>
                                </li>
                            )}
                            {checkPermissions(["admin.recipeGroup.view"], admin.value) && (
                                <li>
                                    <Button
                                        className={`flex items-center justify-start px-5 py-6 hover:bg-border/15 ${
                                            pathname === `/recipe-group` ? "bg-border/10" : ""
                                        }`}
                                        variant="ghost"
                                        asChild
                                    >
                                        <Link className="flex gap-2 w-full hover:text-background" href="/recipe-group">
                                            <TbCircles size="1.45rem" />
                                            <span>گروه محتویات</span>
                                        </Link>
                                    </Button>
                                </li>
                            )}
                            {checkPermissions(["admin.recipeItem.view"], admin.value) && (
                                <li>
                                    <Button
                                        className={`flex items-center justify-start px-5 py-6 hover:bg-border/15 ${
                                            pathname === `/recipe-item` ? "bg-border/10" : ""
                                        }`}
                                        variant="ghost"
                                        asChild
                                    >
                                        <Link className="flex gap-2 w-full hover:text-background" href="/recipe-item">
                                            <TbIceCream2 size="1.45rem" />
                                            <span>ایتم محتویات</span>
                                        </Link>
                                    </Button>
                                </li>
                            )}
                            {checkPermissions(["admin.branches.view"], admin.value) && (
                                <li>
                                    <Button
                                        className={`flex items-center justify-start px-5 py-6 hover:bg-border/15 ${pathname === `/branches` ? "bg-border/10" : ""}`}
                                        variant="ghost"
                                        asChild
                                    >
                                        <Link className="flex gap-2 w-full hover:text-background" href="/branches">
                                            <TbBuildingBank size="1.45rem" />
                                            <span>شعبه ها</span>
                                        </Link>
                                    </Button>
                                </li>
                            )}
                            {checkPermissions(["admin.categories.view"], admin.value) && (
                                <li>
                                    <Button
                                        className={`flex items-center justify-start px-5 py-6 hover:bg-border/15 ${
                                            pathname === `/categories` ? "bg-border/10" : ""
                                        }`}
                                        variant="ghost"
                                        asChild
                                    >
                                        <Link className="flex gap-2 w-full hover:text-background" href="/categories">
                                            <TbBinaryTree size="1.45rem" />
                                            <span>دسته بندی ها</span>
                                        </Link>
                                    </Button>
                                </li>
                            )}
                            <li className="mt-auto">
                                <Button
                                    className={`flex items-center justify-start gap-2 w-full px-5 py-6 hover:text-background hover:bg-destructive/30`}
                                    variant="ghost"
                                    onClick={logout}
                                >
                                    <TbDoorExit size="1.45rem" />
                                    <span>خروج</span>
                                </Button>
                            </li>
                        </ul>
                    </div>
                </nav>
            </aside>
        </>
    );
};

export default SideMenu;
