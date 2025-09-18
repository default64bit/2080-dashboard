import ActiveOrders from "@/components/panel/dashboard/ActiveOrders";
import Dashboard from "@/components/panel/dashboard/Dashboard";
import MainChart from "@/components/panel/dashboard/mainChart/MainChart";
import ProductSales from "@/components/panel/dashboard/productSales/ProductSales";
import TopSellers from "@/components/panel/dashboard/topSellers/TopSellers";
import TopValues from "@/components/panel/dashboard/topValues/TopValues";

const HomePage = () => {
    return (
        <Dashboard>
            <div className="flex flex-col gap-6 w-full grow">
                <TopValues />
                <MainChart />
                <ActiveOrders />
            </div>
            <div className="flex flex-col gap-6 w-full md:max-w-[468px] md:min-w-[448px]">
                <TopSellers />
                <ProductSales />
            </div>
        </Dashboard>
    );
};

export default HomePage;
