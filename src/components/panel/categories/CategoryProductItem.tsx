"use client";
import { Product } from "@/requests/product.fetch";
import { Reorder } from "framer-motion";

const CategoryProductItem = ({ product }: { product: Product }) => {
    return (
        <>
            <Reorder.Item value={product}>
                <div className="flex items-center gap-2 w-full p-2 border border-input rounded-lg bg-background">
                    <img className="w-auto min-w-16 h-10 bg-secondary rounded object-contain" src={product.images.mainImage.src} alt="" />
                    <span>{product.name}</span>
                </div>
            </Reorder.Item>
        </>
    );
};

export default CategoryProductItem;
