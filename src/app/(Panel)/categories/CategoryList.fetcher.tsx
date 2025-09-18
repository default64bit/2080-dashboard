import CategoryList from "@/components/panel/categories/CategoryList";
import { Category, getCategoriesList } from "@/requests/category.fetch";

let categoriesList_initial: Category[] = [];

const CategoryListFetcher = async () => {
    categoriesList_initial = await getCategoriesList("server");

    return (
        <>
            <CategoryList list={categoriesList_initial} />
        </>
    );
};

export default CategoryListFetcher;
