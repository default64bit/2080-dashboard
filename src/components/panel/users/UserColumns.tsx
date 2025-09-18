"use client";
import { Button } from "@/components/shadcn/Button";
import { ColumnDef } from "@tanstack/react-table";
import Link from "next/link";
import { TbPencil } from "react-icons/tb";
import { User, deleteSingleUser } from "@/requests/user.fetch";

export const columns: ColumnDef<User>[] = [
    {
        id: "user",
        header: "کاربر",
        cell: ({ row }) => {
            return <span>{`${row.original.firstName} ${row.original.lastName}`}</span>;
        },
    },
    {
        id: "phone",
        header: "شماره موبایل",
        cell: ({ row }) => row.original.phone,
    },
    {
        id: "wallet",
        header: "کیف پول",
        cell: ({ row }) => {
            return (
                <>
                    <span>{Intl.NumberFormat().format(Number(row.original.walletBalance))}</span>
                    <i className="text-xs px-1 opacity-65">تومان</i>
                </>
            );
        },
    },
    {
        id: "clubGroups",
        header: "گروه های باشگاه مشتریان",
        cell: ({ row }) => {
            return (
                <div className="flex flex-wrap items-center gap-2">
                    {row.original.club?.groups?.map((group, i) => (
                        <small className="inline-block pt-1 px-2 rounded-sm bg-accent" key={i}>
                            {group.displayName}
                        </small>
                    ))}
                </div>
            );
        },
    },
    {
        id: "createdAt",
        header: "تاریخ ثبت نام",
        cell: ({ row }) => Intl.DateTimeFormat("fa", { timeStyle: "short", dateStyle: "medium" }).format(new Date(row.original.createdAt)),
    },
    {
        id: "actions",
        header: "عملیات",
        cell: ({ row, table }) => {
            const deleteHandle = async () => {
                await deleteSingleUser("client", row.original.id);
                table.options.meta?.refresh();
            };
            return (
                <>
                    <div className="flex items-center gap-2 max-w-fit">
                        <Link href={`/users/${row.original.id}?v=${Date.now()}`}>
                            <Button className="p-2.5 hover:bg-sky-700 group" variant="outline" size="sm">
                                <TbPencil className="text-sky-700 group-hover:text-background" size="1.1rem" />
                            </Button>
                        </Link>
                        {/* <DeleteUserDialog id={row.original.id} rowIndex={row.index} deleteHandle={deleteHandle} /> */}
                    </div>
                </>
            );
        },
    },
];
