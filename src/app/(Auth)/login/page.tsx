"use client";
import { Button } from "@/components/shadcn/Button";
import { Card, CardContent } from "@/components/shadcn/Card";
import { Input } from "@/components/shadcn/Input";
import { TbLoader } from "react-icons/tb";
import { useToast } from "@/components/shadcn/UseToast";
import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";

const LoginPage = () => {
    const { toast } = useToast();
    const router = useRouter();

    const [loading, setLoading] = useState(false);

    const login = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        setLoading(true);
        const body: any = {};
        const data = new FormData(event.currentTarget);
        data.forEach((v, k) => (body[k] = v));

        const R = await fetch("/api/auth/login", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body) });
        const response: any = (await R.json().catch((e) => {})) || {};
        setLoading(false);

        if (R.status >= 400) {
            toast({ title: "Whoops...", description: response.message ?? "Unknow Error", variant: "destructive" });
            return;
        }

        router.replace("/");
    };

    return (
        <Card className="w-full max-w-96 bg-border/10">
            <CardContent className="flex flex-col items-center gap-6 w-full p-8">
                <Image src="/images/logo.svg" width={80} height={80} alt="logo" />
                <h1 className="text-3xl font-bold">ورود ادمین</h1>
                <form className="flex flex-col items-start gap-4 w-full" key="enter" onSubmit={login}>
                    <Input className="py-6" type="text" name="mobile" placeholder="شماره موبایل" required />
                    <Input className="py-6" type="password" name="password" placeholder="رمزعبور" required />
                    <Button className="w-full py-6" type="submit" disabled={loading}>
                        {loading ? <TbLoader className="animate-spin" size="1.25rem" /> : "ورود"}
                    </Button>
                </form>
            </CardContent>
        </Card>
    );
};

export default LoginPage;
