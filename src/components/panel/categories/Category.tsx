import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/shadcn/Accordion";
import { Card } from "@/components/shadcn/Card";
import { Category, deleteSingleCategory } from "@/requests/category.fetch";
import { Reorder } from "framer-motion";
import { TbGridDots, TbPencil, TbPlus } from "react-icons/tb";
import { useDragControls } from "framer-motion";
import CategoryList from "./CategoryList";
import { Button } from "@/components/shadcn/Button";
import Link from "next/link";
import DeleteCategoryDialog from "./DeleteCategoryDialog";

const CategoryItem = ({ category, list, deleteHandle }: { category: Category; list: Category[]; deleteHandle: () => Promise<void> }) => {
    const controls = useDragControls();

    return (
        <Reorder.Item value={category} dragListener={false} dragControls={controls}>
            {/* <Accordion type="single" collapsible className="w-full"> */}
            {/* <AccordionItem value={category.id}> */}
            <div className={`flex flex-col gap-2 ps-3 ms-3 select-none ${category.parentId ? "border-s-2" : ""}`}>
                <Card className="flex items-center gap-2 p-2 mb-2 w-full bg-stone-50">
                    <div className="cursor-grab active:cursor-grabbing" onPointerDown={(e) => controls.start(e)} style={{ touchAction: "none" }}>
                        <TbGridDots className="text-stone-800" />
                        <TbGridDots className="text-stone-800 -mt-0.5" />
                    </div>
                    <div className="w-full grow">
                        {category.subCategories?.length ? (
                            // <AccordionTrigger>{category.name}</AccordionTrigger>
                            <div className="py-2">{category.name}</div>
                        ) : (
                            <div className="py-2">{category.name}</div>
                        )}
                    </div>
                    {category.layer !== 3 ? (
                        <Link href={`/categories/create?parent=${category.id}`}>
                            <Button className="p-2.5 hover:bg-emerald-700 group" variant="outline" size="sm">
                                <TbPlus className="text-emerald-700 group-hover:text-background" size="1.1rem" />
                            </Button>
                        </Link>
                    ) : (
                        <></>
                    )}
                    <Link href={`/categories/${category.id}?v=${Date.now()}`}>
                        <Button className="p-2.5 hover:bg-sky-700 group" variant="outline" size="sm">
                            <TbPencil className="text-sky-700 group-hover:text-background" size="1.1rem" />
                        </Button>
                    </Link>
                    <DeleteCategoryDialog id={category.id} deleteHandle={deleteHandle} />
                </Card>
                <CategoryList list={category.subCategories || []} />
                {/* <AccordionContent >
                        </AccordionContent> */}
                {/* {category.subCategories?.length ? <span className="mb-0.5"></span> : <></>} */}
            </div>
            {/* </AccordionItem> */}
            {/* </Accordion> */}
        </Reorder.Item>
    );
};

export default CategoryItem;
