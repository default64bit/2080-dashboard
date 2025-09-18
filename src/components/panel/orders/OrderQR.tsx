"use client";
import { useEffect, useRef } from "react";
import QR from "@/lib/qrcodegen";
import { cn } from "@/lib/utils";

const OrderQR = ({ text, className }: { text: string; className?: string }) => {
    const canvas = useRef<HTMLCanvasElement>(null);
    const cells = QR.QrCode.encodeText(text, QR.QrCode.Ecc.QUARTILE).getModules();
    const size = 128;

    let cellLength = 0;
    let cellNumbers = 0;
    const drawQR = () => {
        if (!canvas.current) return;

        const ctx = canvas.current?.getContext("2d");
        if (!ctx) return;

        const margin = 0;
        cellLength = cells.length;
        cellNumbers = cells.length + margin * 2;

        const devicePixelRatio = window.devicePixelRatio || 1;
        const canvasScale = (size / cellNumbers) * devicePixelRatio;
        canvas.current.width = canvas.current.height = size * devicePixelRatio;
        ctx.scale(canvasScale, canvasScale);

        cells.forEach((row, rdx) => {
            row.forEach((cell, cdx) => {
                if (!cell) return;
                ctx.fillRect(cdx, rdx, 1, 1);
            });
        });
    };

    useEffect(() => {
        drawQR();
    }, []);

    return <canvas className={cn("w-20 aspect-square", className)} ref={canvas}></canvas>;
};

export default OrderQR;
