"use client";
import { MainChartResponse } from "@/requests/dashboard.fetch";
import { Chart as ChartJS, registerables } from "chart.js";
import { useContext, useEffect, useState } from "react";
import { Chart } from "react-chartjs-2";
import { DashboardContext } from "../Dashboard";

ChartJS.register(...registerables);
ChartJS.defaults.font.family = "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif";
ChartJS.defaults.font.size = 11;

const datasetDefaults = {
    borderColor: "#333a",
    lineTension: 0.4,
    fill: true,
    borderWidth: 0,
    pointBorderWidth: 0,
    pointStyle: "circle",
    pointRadius: 6,
    pointHoverRadius: 10,

    backgroundColor: "#0d794bdd",
    borderRadius: 10,
    borderSkipped: false,
};

const ChartBox = ({
    initialData,
    initialLabels,
    updater,
}: {
    initialData: number[];
    initialLabels: string[];
    updater: (...args: any) => Promise<MainChartResponse>;
}) => {
    const dashboard = useContext(DashboardContext);

    const [data, setData] = useState<number[] | undefined>(initialData);
    const [labels, setLabels] = useState<string[] | undefined>(initialLabels);

    const update = async () => {
        const { data: newData, labels: newLabels } = await updater(dashboard.value.mainChartMode, dashboard.value.time);
        setData(newData);
        setLabels(newLabels);
    };

    // when the dashboard time changed, trigger a value update with a provided method of update
    useEffect(() => {
        update();
    }, [dashboard.value.time, dashboard.value.mainChartMode]);

    return (
        <Chart
            type="bar"
            className="w-full"
            options={{
                responsive: true,
                maintainAspectRatio: true,
                interaction: { mode: "index", intersect: false },
                plugins: {
                    legend: { display: false },
                    title: { display: false },
                },
                scales: {
                    x: { grid: { display: false }, offset: true },
                    y: { grid: { display: false }, offset: true },
                },
            }}
            data={{
                labels: labels,
                datasets: [
                    {
                        data: data,
                        normalized: true,
                        type: "bar",
                        hoverBackgroundColor: "#0d794bbb",
                        maxBarThickness: 65,
                        ...datasetDefaults,
                    },
                    {
                        data: data,
                        normalized: true,
                        type: "scatter",
                        backgroundColor: "#9555",
                        borderColor: "#3335",
                        borderWidth: 5,
                        pointStyle: "line",
                        hoverBorderWidth: 15,
                    },
                ],
            }}
        />
    );
};

export default ChartBox;
