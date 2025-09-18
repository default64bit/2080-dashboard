"use client";
import { Combo } from "@/requests/combo.fetch";
import { Reorder } from "framer-motion";

const ComboSortItem = ({ combo }: { combo: Combo }) => {
    return (
        <>
            <Reorder.Item value={combo}>
                <div className="flex items-center gap-2 w-full p-2 border border-input rounded-lg bg-background">
                    <img className="w-auto min-w-16 h-10 bg-secondary rounded object-contain" src={combo.images.mainImage.src} alt="" />
                    <span>{combo.title}</span>
                    <span>{combo.discountPercent}%</span>
                </div>
            </Reorder.Item>
        </>
    );
};

export default ComboSortItem;
