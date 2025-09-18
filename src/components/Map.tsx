"use client";
import { Map, Feature } from "@neshan-maps-platform/ol";
import * as proj from "@neshan-maps-platform/ol/proj";
import * as source from "@neshan-maps-platform/ol/source";
import * as geom from "@neshan-maps-platform/ol/geom";
import * as style from "@neshan-maps-platform/ol/style";
import * as layer from "@neshan-maps-platform/ol/layer";
import NeshanMap from "@neshan-maps-platform/react-openlayers";
import { Dispatch, useEffect, useState } from "react";
import { TbMapPinFilled } from "react-icons/tb";

const MapElement = ({ mapCenter, setMapCenter }: { mapCenter: [number, number, number]; setMapCenter: Dispatch<[number, number, number]> }) => {
    const [olMap, setOlMap] = useState<Map>();
    const onInit = (map: Map) => {
        setOlMap(map);
    };
    useEffect(() => {
        olMap?.on("moveend", () => {
            const center = olMap.getView().getCenter();
            const zoom = olMap.getView().getZoom();
            if (center && zoom) {
                const lonLat = proj.toLonLat(center);
                setMapCenter([lonLat[1], lonLat[0], zoom]);

                const circle = new geom.Circle(center, 32);
                const circleFeature = new Feature(circle);
                const vectorSource = new source.Vector({ features: [circleFeature] });
                const shapeStyle = new style.Style({
                    fill: new style.Fill({ color: "rgba(105, 100, 150, 0.3)" }),
                    stroke: new style.Stroke({ width: 3, color: "rgba(25, 150, 50, 0.2)" }),
                });
                const vectorLayer = new layer.Vector({ source: vectorSource, style: shapeStyle });

                const layers = olMap.getLayers().getArray();
                olMap.setLayers([...layers.slice(0, 2), vectorLayer]);
            }
        });

        const clearLogoTimeout = setTimeout(() => {
            const markElm = document.querySelector(".ol-overlaycontainer-stopevent + div");
            if (markElm) markElm.innerHTML = "";
        }, 100);

        return () => {
            clearTimeout(clearLogoTimeout);
        };
    }, [olMap]);

    return (
        <>
            <div className="relative">
                <NeshanMap
                    mapKey={process.env.NEXT_PUBLIC_NESHAN_WEB_API_KEY || ""}
                    className="w-full h-80 overflow-hidden rounded-xl"
                    center={{ latitude: mapCenter[0], longitude: mapCenter[1] }}
                    zoom={mapCenter[2]}
                    // defaultType="neshan"
                    onInit={onInit}
                />
                <TbMapPinFilled className="absolute text-red-600 z-20" size="2rem" style={{ top: "calc(50% - 1rem)", insetInlineStart: "calc(50% - 1rem)" }} />
            </div>
        </>
    );
};

export default MapElement;
