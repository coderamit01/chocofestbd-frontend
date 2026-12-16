"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import { CourierClient } from "@/services/courier.client";
import type { PathaoArea, PathaoCity, PathaoStore, PathaoZone } from "@/types/courier";

type Keyed<T> = { key: string; items: T[] };

export function usePathaoLocations(enabled: boolean, cityId: string, zoneId: string) {
  const [stores, setStores] = useState<PathaoStore[]>([]);
  const [cities, setCities] = useState<PathaoCity[]>([]);
  const [zones, setZones] = useState<Keyed<PathaoZone>>({ key: "", items: [] });
  const [areas, setAreas] = useState<Keyed<PathaoArea>>({ key: "", items: [] });

  useEffect(() => {
    if (!enabled) return;
    let active = true;
    Promise.all([CourierClient.pathaoStores(), CourierClient.pathaoCities()])
      .then(([storeList, cityList]) => {
        if (!active) return;
        setStores(storeList.data ?? []);
        setCities(cityList.data ?? []);
      })
      .catch((error: unknown) => {
        if (active) toast.error("Couldn’t load Pathao locations", { description: error instanceof Error ? error.message : undefined });
      });
    return () => {
      active = false;
    };
  }, [enabled]);

  useEffect(() => {
    if (!enabled || !cityId) return;
    let active = true;
    CourierClient.pathaoZones(Number(cityId))
      .then(({ data }) => active && setZones({ key: cityId, items: data ?? [] }))
      .catch(() => active && setZones({ key: cityId, items: [] }));
    return () => {
      active = false;
    };
  }, [enabled, cityId]);

  useEffect(() => {
    if (!enabled || !zoneId) return;
    let active = true;
    CourierClient.pathaoAreas(Number(zoneId))
      .then(({ data }) => active && setAreas({ key: zoneId, items: data ?? [] }))
      .catch(() => active && setAreas({ key: zoneId, items: [] }));
    return () => {
      active = false;
    };
  }, [enabled, zoneId]);

  return {
    stores,
    cities,
    zones: zones.key === cityId ? zones.items : [],
    areas: areas.key === zoneId ? areas.items : [],
  };
}
