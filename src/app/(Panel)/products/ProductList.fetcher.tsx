import { columns } from "@/components/panel/products/ProductColumns";
import { DataTable } from "@/components/shadcn/DataTable";
import { PaginatedResponse, QueryParam } from "@/interfaces/request.interface";
import { ProductQueryContext } from "@/providers/ProductQueryContext.provider";
import { Product, getProductsList } from "@/requests/product.fetch";

const ProductListFetcher = async () => {
    let { records, total, page, pageTotal } = await getProductsList("server");

    const reFetchProducts = async (queryParam: QueryParam): Promise<PaginatedResponse<Product>> => {
        "use server";
        return await getProductsList("server", queryParam);
    };

    return (
        <>
            <DataTable
                columns={columns}
                data={records}
                paginationMetadata={{ total, page, pageTotal }}
                fetcher={reFetchProducts}
                queryContext={ProductQueryContext}
            />
        </>
    );
};

export default ProductListFetcher;
