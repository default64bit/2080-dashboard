import "@/app/globals.css";
import Header from "@/components/panel/Header";
import SideMenu from "@/components/panel/SideMenu";
import Providers from "@/providers/MainProvider";
import { Toaster } from "@/components/shadcn/Toaster";
import type { Metadata } from "next";
import localFont from "next/font/local";
import RefreshToken from "@/components/RefreshToken";
import ProvidersFetcher from "../Provider.fetcher";

// const inter = Inter({ subsets: ["latin"] });
// const vazirmatn = Vazirmatn({ subsets: ["latin"] });

const iransansx = localFont({
    src: [
        {
            path: "../../../public/src/fonts/IranSansX/woff2/IRANSansXFaNum-Thin.woff2",
            weight: "100",
            style: "normal",
        },
        {
            path: "../../../public/src/fonts/IranSansX/woff2/IRANSansXFaNum-UltraLight.woff2",
            weight: "200",
            style: "normal",
        },
        {
            path: "../../../public/src/fonts/IranSansX/woff2/IRANSansXFaNum-Light.woff2",
            weight: "300",
            style: "normal",
        },
        {
            path: "../../../public/src/fonts/IranSansX/woff2/IRANSansXFaNum-Medium.woff2",
            weight: "500",
            style: "normal",
        },
        {
            path: "../../../public/src/fonts/IranSansX/woff2/IRANSansXFaNum-DemiBold.woff2",
            weight: "600",
            style: "normal",
        },
        {
            path: "../../../public/src/fonts/IranSansX/woff2/IRANSansXFaNum-ExtraBold.woff2",
            weight: "800",
            style: "normal",
        },
        {
            path: "../../../public/src/fonts/IranSansX/woff2/IRANSansXFaNum-Black.woff2",
            weight: "900",
            style: "normal",
        },
        {
            path: "../../../public/src/fonts/IranSansX/woff2/IRANSansXFaNum-ExtraBlack.woff2",
            weight: "950",
            style: "normal",
        },
        {
            path: "../../../public/src/fonts/IranSansX/woff2/IRANSansXFaNum-Heavy.woff2",
            weight: "1000",
            style: "normal",
        },
        {
            path: "../../../public/src/fonts/IranSansX/woff2/IRANSansXFaNum-Bold.woff2",
            weight: "bold",
            style: "normal",
        },
        {
            path: "../../../public/src/fonts/IranSansX/woff2/IRANSansXFaNum-Regular.woff2",
            weight: "normal",
            style: "normal",
        },
    ],
    variable: "--font-iransansx",
});

export const metadata: Metadata = {
    title: "کافه 2080",
    description: "",
};

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
    return (
        <html lang="fa" dir="rtl" className={`${iransansx.variable}`}>
            <body>
                <RefreshToken />
                <Providers>
                    <ProvidersFetcher />
                    <div className="flex w-full h-full">
                        <SideMenu />
                        <div className="flex flex-col w-full h-[100svh] max-h-full grow">
                            <Header />
                            <main className="flex flex-col gap-2 w-full h-[100svh] overflow-auto p-3 md:p-8">{children}</main>
                        </div>
                    </div>
                </Providers>
                <Toaster />
            </body>
        </html>
    );
}
