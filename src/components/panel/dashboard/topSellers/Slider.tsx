"use client";
import { TopSellersResponse } from "@/requests/dashboard.fetch";
import { useContext, useEffect, useState } from "react";
import { DashboardContext } from "../Dashboard";
import clsx from "clsx";
import { Swiper, SwiperSlide, useSwiper } from "swiper/react";
import { Pagination } from "swiper/modules";
import { Button } from "@/components/shadcn/Button";
import { TbArrowLeft, TbArrowRight, TbCup } from "react-icons/tb";
import "swiper/css";

const CustomPagination = ({ p }: { p: any }) => {
  const swiper = useSwiper();
  return (
    <div className="absolute -bottom-3 flex items-center justify-center gap-1 w-full">
      {swiper.pagination?.bullets.map((b, i) => (
        <span
          className={clsx(
            "inline-block w-1.5 h-1.5 rounded-full bg-white/75",
            b.classList.contains("swiper-pagination-bullet-active") &&
              "!bg-emerald-300"
          )}
          key={i}
        />
      ))}
    </div>
  );
};

const CustomNavigation = () => {
  const swiper = useSwiper();
  return (
    <div className="absolute -bottom-2 flex items-center justify-between gap-1 w-full z-10">
      <Button
        className="w-8 h-8 rounded-full p-1 -ms-3"
        variant="secondary"
        onClick={() => swiper.slidePrev()}
      >
        <TbArrowRight size="1rem" />
      </Button>
      <Button
        className="w-8 h-8 rounded-full p-1 -me-3"
        variant="secondary"
        onClick={() => swiper.slideNext()}
      >
        <TbArrowLeft size="1rem" />
      </Button>
    </div>
  );
};

const Slider = ({
  initialData,
  updater,
}: {
  initialData: TopSellersResponse[];
  updater: (...args: any) => Promise<TopSellersResponse[]>;
}) => {
  const dashboard = useContext(DashboardContext);

  const [pagination, setPagination] = useState(false);
  const paginationUpdate = () => setPagination(!pagination);

  const [data, setData] = useState<TopSellersResponse[]>(initialData);
  const update = async () => {
    const newData = await updater(
      dashboard.value.topSellersMode,
      dashboard.value.time
    );
    setData(newData);
  };

  // when the dashboard time changed, trigger a value update with a provided method of update
  useEffect(() => {
    update();
  }, [dashboard.value.time, dashboard.value.topSellersMode]);

  return (
    <ul className="flex gap-2 w-full max-w-full h-full grow overflow-hidden">
      <Swiper
        className="w-full !static"
        modules={[Pagination]}
        slidesPerView="auto"
        pagination
        onPaginationUpdate={paginationUpdate}
      >
        {data.map((row, i) => (
          <SwiperSlide className="!w-auto me-2" key={i}>
            <li className="flex flex-col items-center gap-1 p-2 w-24 h-full bg-neutral-700 shrink-0 rounded-md">
              {/* <TbCup className="opacity-60" size="6rem" /> */}
              <img
                className="w-full aspect-square object-cover"
                src={row.model?.image}
                alt=""
              />
              <span className="min-h-6 whitespace-nowrap overflow-hidden overflow-ellipsis">{row.model?.name}</span>
              <div className="flex items-center gap-1">
                {Intl.NumberFormat().format(row.sells)}{" "}
                <small className="text-xs opacity-75">بار</small>
              </div>
            </li>
          </SwiperSlide>
        ))}
        <CustomPagination p={pagination} />
        <CustomNavigation />
      </Swiper>
    </ul>
  );
};

export default Slider;
