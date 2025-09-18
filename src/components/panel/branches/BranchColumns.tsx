"use client";
import { Button } from "@/components/shadcn/Button";
import { ColumnDef } from "@tanstack/react-table";
import Link from "next/link";
import { TbPencil } from "react-icons/tb";
import { Branch } from "@/requests/branch.fetch";

export const columns: ColumnDef<Branch>[] = [
    {
        id: "name",
        header: "شعبه",
        cell: ({ row }) => {
            return <span>{row.original.name}</span>;
        },
    },
    {
        id: "address",
        header: "آدرس",
        cell: ({ row }) => row.original.address,
    },
    {
        id: "tellphone",
        header: "شماره تماس",
        cell: ({ row }) => row.original.tellphone,
    },
    {
        id: "orderableTypes",
        header: "نوع سفارشات",
        cell: ({ row }) => {
            return (
                <div className="flex flex-wrap items-center gap-2">
                    {row.original.orderableTypes?.map((type, i) => (
                        <small className="inline-block pt-1 px-2 rounded-sm bg-accent" key={i}>{type}</small>
                    ))}
                </div>
            );
        },
    },
    {
        id: "actions",
        header: "عملیات",
        cell: ({ row, table }) => {
            // const deleteHandle = async () => {
            //     await deleteSingleUser("client", row.original.id);
            //     table.options.meta?.refresh();
            // };
            return (
                <>
                    <div className="flex items-center gap-2 max-w-fit">
                        <Link href={`/branches/${row.original.id}?v=${Date.now()}`}>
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
