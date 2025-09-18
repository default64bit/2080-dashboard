import CategoryProductList from "@/components/panel/categories/CategoryProductList";
import EditCategoryForm from "@/components/panel/categories/EditCategoryForm";
import { Separator } from "@/components/shadcn/Seperator";
import { Category, getSingleCategory } from "@/requests/category.fetch";

let category: Category;

const EditCategoryFormFetcher = async ({ categoryId }: { categoryId: string }) => {
    category = await getSingleCategory("server", categoryId);

    return (
        <>
            <EditCategoryForm category={category} categoryId={categoryId} />
            <div className="flex flex-col gap-3 w-full mt-5">
                <div className="flex flex-col ">
                    <h3 className="text-xl font-bold">محصولات</h3>
                    <span className="opacity-75 text-sm">از این قسمت میتوانید ترتیب محصولات در این دسته بندی را تغییر دهید</span>
                </div>
                <CategoryProductList category={category} />
            </div>
        </>
    );
};

export default EditCategoryFormFetcher;
