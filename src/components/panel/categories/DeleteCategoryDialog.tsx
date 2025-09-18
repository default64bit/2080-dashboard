"use client";

import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger,
} from "@/components/shadcn/AlertDialog";
import { Button } from "@/components/shadcn/Button";
import { useState } from "react";
import { TbLoader, TbTrash } from "react-icons/tb";

const DeleteCategoryDialog = ({ id, deleteHandle }: { id: string; deleteHandle: () => Promise<void> }) => {
    const [loading, setLoading] = useState(false);
    const onConfirm = async () => {
        if (loading) return;
        setLoading(true);
        await deleteHandle();
        setLoading(false);
    };

    return (
        <AlertDialog>
            <AlertDialogTrigger asChild>
                <Button className="p-2.5 hover:bg-rose-700 group" variant="outline" size="sm">
                    <TbTrash className="text-rose-700 group-hover:text-background" size="1.1rem" />
                </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
                <AlertDialogHeader>
                    <AlertDialogTitle>از حذف این دسته بندی مطمئن هستید؟</AlertDialogTitle>
                    <AlertDialogDescription className="bg-rose-500/5 text-rose-700 p-2 rounded-md">با حذف این دسته بندی تمام زیر دسته بندی و زیر محصولات این دسته حذف خواهند شد!</AlertDialogDescription>
                    <AlertDialogDescription>این عملیات بازگشت ناپذیر است!</AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter className="flex items-center gap-2 w-full">
                    <AlertDialogCancel>بازگشت</AlertDialogCancel>
                    <Button variant="destructive" onClick={onConfirm} disabled={loading}>
                        {loading ? <TbLoader className="animate-spin" /> : <span>حذف محصول</span>}
                    </Button>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    );
};

export default DeleteCategoryDialog;
