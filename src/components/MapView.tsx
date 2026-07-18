import { useEffect, useRef, useState, useMemo } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { Search, MapPin, Loader2, Navigation, X } from "lucide-react";
import type { MapLocation } from "@/store/dateStore";
import { useToast } from "@/components/Toast";
import { dateConfig } from "@/data/dateConfig";

delete (L.Icon.Default.prototype as unknown as { _getIconUrl?: unknown })
  ._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

interface MapViewProps {
  location: MapLocation | null;
  onLocationChange: (loc: MapLocation) => void;
  height?: number;
}

const HOT_PLACES: { name: string; lat: number; lng: number; city: string }[] = [
  { name: "天安门广场", lat: 39.9055, lng: 116.3976, city: "北京" },
  { name: "故宫博物院", lat: 39.9163, lng: 116.3972, city: "北京" },
  { name: "王府井", lat: 39.9151, lng: 116.4105, city: "北京" },
  { name: "三里屯", lat: 39.937, lng: 116.455, city: "北京" },
  { name: "国贸 CBD", lat: 39.9087, lng: 116.4605, city: "北京" },
  { name: "颐和园", lat: 39.9999, lng: 116.2755, city: "北京" },
  { name: "什刹海", lat: 39.9376, lng: 116.3808, city: "北京" },
  { name: "南锣鼓巷", lat: 39.9369, lng: 116.403, city: "北京" },
  { name: "东方明珠", lat: 31.2397, lng: 121.4996, city: "上海" },
  { name: "外滩", lat: 31.2396, lng: 121.4896, city: "上海" },
  { name: "南京路步行街", lat: 31.2358, lng: 121.477, city: "上海" },
  { name: "人民广场", lat: 31.2304, lng: 121.4737, city: "上海" },
  { name: "陆家嘴", lat: 31.2358, lng: 121.4996, city: "上海" },
  { name: "迪士尼乐园", lat: 31.1434, lng: 121.6568, city: "上海" },
  { name: "广州塔", lat: 23.1066, lng: 113.3239, city: "广州" },
  { name: "珠江新城", lat: 23.1167, lng: 113.325, city: "广州" },
  { name: "深圳湾公园", lat: 22.5233, lng: 114.055, city: "深圳" },
  { name: "世界之窗", lat: 22.5352, lng: 113.971, city: "深圳" },
  { name: "春熙路", lat: 30.6571, lng: 104.0656, city: "成都" },
  { name: "宽窄巷子", lat: 30.6675, lng: 104.061, city: "成都" },
  { name: "西湖", lat: 30.2596, lng: 120.1304, city: "杭州" },
  { name: "黄鹤楼", lat: 30.5445, lng: 114.305, city: "武汉" },
  { name: "解放碑", lat: 29.5585, lng: 106.578, city: "重庆" },
  { name: "洪崖洞", lat: 29.563, lng: 106.586, city: "重庆" },
  { name: "回民街", lat: 34.2627, lng: 108.943, city: "西安" },
  { name: "大雁塔", lat: 34.2225, lng: 108.966, city: "西安" },
  { name: "中央大街", lat: 45.7777, lng: 126.618, city: "哈尔滨" },
  { name: "鼓浪屿", lat: 24.4439, lng: 118.064, city: "厦门" },
];

async function fetchWithTimeout(
  url: string,
  options: RequestInit & { timeout?: number } = {},
) {
  const { timeout = 5000, ...rest } = options;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeout);
  try {
    const res = await fetch(url, { ...rest, signal: controller.signal });
    return res;
  } finally {
    clearTimeout(timer);
  }
}

export default function MapView({
  location,
  onLocationChange,
  height = 240,
}: MapViewProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);
  const markerRef = useRef<L.Marker | null>(null);
  const { showToast } = useToast();

  const [searchText, setSearchText] = useState("");
  const [geocoding, setGeocoding] = useState(false);
  const [searching, setSearching] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(false);

  const suggestions = useMemo(() => {
    const q = searchText.trim().toLowerCase();
    if (!q) return [];
    return HOT_PLACES.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.city.toLowerCase().includes(q),
    ).slice(0, 8);
  }, [searchText]);

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    const defaultCenter: L.LatLngExpression = [39.9087, 116.3975];
    const initialCenter = location
      ? ([location.lat, location.lng] as L.LatLngExpression)
      : defaultCenter;

    const map = L.map(containerRef.current, {
      center: initialCenter,
      zoom: location ? 15 : 11,
      zoomControl: true,
      attributionControl: false,
    });

    L.tileLayer(
      "https://webrd0{s}.is.autonavi.com/appmaptile?lang=zh_cn&size=1&scale=1&style=8&x={x}&y={y}&z={z}",
      {
        subdomains: ["1", "2", "3", "4"],
        maxZoom: 18,
      },
    ).addTo(map);

    map.on("click", (e: L.LeafletMouseEvent) => {
      const { lat, lng } = e.latlng;
      setMarker(lat, lng);
      const addr = `${lat.toFixed(5)}, ${lng.toFixed(5)}`;
      onLocationChange({ lat, lng, address: addr });
      void reverseGeocode(lat, lng);
    });

    mapRef.current = map;

    if (location) {
      setMarker(location.lat, location.lng);
    }

    setTimeout(() => {
      map.invalidateSize();
    }, 200);

    return () => {
      map.remove();
      mapRef.current = null;
      markerRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const setMarker = (lat: number, lng: number) => {
    if (!mapRef.current) return;
    if (markerRef.current) {
      markerRef.current.setLatLng([lat, lng]);
    } else {
      markerRef.current = L.marker([lat, lng]).addTo(mapRef.current);
    }
    mapRef.current.panTo([lat, lng]);
  };

  /** 高德逆地理编码（坐标转地址） */
  const amapReverseGeocode = async (lat: number, lng: number) => {
    if (!dateConfig.amapKey) return null;
    try {
      const res = await fetchWithTimeout(
        `https://restapi.amap.com/v3/geocode/regeo?key=${dateConfig.amapKey}&location=${lng},${lat}&output=json&radius=10&extensions=base`,
        { timeout: 4000 },
      );
      const data = await res.json();
      if (data.status === "1" && data.regeocode?.formatted_address) {
        return data.regeocode.formatted_address;
      }
    } catch {
      // ignore
    }
    return null;
  };

  /** 高德地理编码（地址转坐标） */
  const amapGeocode = async (query: string) => {
    if (!dateConfig.amapKey) return null;
    try {
      const res = await fetchWithTimeout(
        `https://restapi.amap.com/v3/geocode/geo?key=${dateConfig.amapKey}&address=${encodeURIComponent(query)}&output=json`,
        { timeout: 4000 },
      );
      const data = await res.json();
      if (data.status === "1" && data.geocodes && data.geocodes.length > 0) {
        const loc = data.geocodes[0];
        return {
          lat: parseFloat(loc.location.split(",")[1]),
          lng: parseFloat(loc.location.split(",")[0]),
          address: loc.formatted_address || loc.address,
        };
      }
    } catch {
      // ignore
    }
    return null;
  };

  /** 反向地理编码：优先高德，失败用 Nominatim，最后用经纬度 */
  const reverseGeocode = async (lat: number, lng: number) => {
    setGeocoding(true);
    try {
      const amapAddr = await amapReverseGeocode(lat, lng);
      if (amapAddr) {
        onLocationChange({ lat, lng, address: amapAddr });
        return;
      }
      const res = await fetchWithTimeout(
        `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}&zoom=18&addressdetails=1&accept-language=zh-CN`,
        {
          headers: { "Accept-Language": "zh-CN" },
          timeout: 5000,
        },
      );
      if (!res.ok) throw new Error("network error");
      const data = await res.json();
      if (data.display_name) {
        onLocationChange({ lat, lng, address: data.display_name });
      }
    } catch {
      // 保持经纬度地址，不打扰用户
    } finally {
      setGeocoding(false);
    }
  };

  /** 搜索：优先高德，失败用本地热门地点 */
  const handleSearch = async () => {
    const query = searchText.trim();
    if (!query) return;
    setSearching(true);
    setShowSuggestions(false);

    try {
      const amapResult = await amapGeocode(query);
      if (amapResult) {
        setMarker(amapResult.lat, amapResult.lng);
        if (mapRef.current) mapRef.current.setZoom(16);
        onLocationChange({
          lat: amapResult.lat,
          lng: amapResult.lng,
          address: amapResult.address,
        });
        showToast("找到啦～", "success", 1500);
        setSearching(false);
        return;
      }

      const res = await fetchWithTimeout(
        `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(
          query,
        )}&limit=1&addressdetails=1&accept-language=zh-CN`,
        { timeout: 6000 },
      );
      if (!res.ok) throw new Error("network error");
      const data = await res.json();
      if (data && data.length > 0) {
        const { lat, lon, display_name } = data[0];
        const latNum = parseFloat(lat);
        const lngNum = parseFloat(lon);
        setMarker(latNum, lngNum);
        if (mapRef.current) mapRef.current.setZoom(16);
        onLocationChange({ lat: latNum, lng: lngNum, address: display_name });
        showToast("找到啦～", "success", 1500);
      } else {
        showToast("没找到这个地方，试试更具体的名称？", "warning");
      }
    } catch {
      const local = HOT_PLACES.find(
        (p) =>
          p.name === query ||
          p.name.includes(query) ||
          query.includes(p.name),
      );
      if (local) {
        setMarker(local.lat, local.lng);
        if (mapRef.current) mapRef.current.setZoom(15);
        onLocationChange({
          lat: local.lat,
          lng: local.lng,
          address: `${local.city} · ${local.name}`,
        });
        showToast(`已定位到 ${local.name}`, "success", 1500);
      } else {
        showToast("搜索较慢，先点地图选点试试呀～", "warning");
      }
    } finally {
      setSearching(false);
    }
  };

  const handlePickSuggestion = (place: (typeof HOT_PLACES)[number]) => {
    setSearchText(place.name);
    setShowSuggestions(false);
    setMarker(place.lat, place.lng);
    if (mapRef.current) mapRef.current.setZoom(15);
    onLocationChange({
      lat: place.lat,
      lng: place.lng,
      address: `${place.city} · ${place.name}`,
    });
    showToast(`已选：${place.name}`, "success", 1200);
  };

  const handleLocateMe = () => {
    if (!navigator.geolocation) {
      showToast("你的浏览器不支持定位功能~", "warning");
      return;
    }
    setGeocoding(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude, longitude } = pos.coords;
        setMarker(latitude, longitude);
        if (mapRef.current) mapRef.current.setZoom(16);
        onLocationChange({
          lat: latitude,
          lng: longitude,
          address: `${latitude.toFixed(5)}, ${longitude.toFixed(5)}`,
        });
        void reverseGeocode(latitude, longitude);
        showToast("已定位到你的位置～", "success", 1500);
      },
      (err) => {
        setGeocoding(false);
        const messages: Record<number, string> = {
          1: "定位失败：请允许浏览器获取你的位置",
          2: "定位失败：位置信息不可用",
          3: "定位超时：请稍后再试",
        };
        showToast(messages[err.code] || "定位失败，请手动选择位置", "warning");
      },
      { enableHighAccuracy: true, timeout: 8000, maximumAge: 0 },
    );
  };

  const clearSearch = () => {
    setSearchText("");
    setShowSuggestions(false);
  };

  return (
    <div className="overflow-hidden rounded-2xl border-2 border-pink-200 bg-white shadow-sm">
      <div className="relative border-b border-pink-100 p-2">
        <div className="flex items-center gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-300" />
            <input
              type="text"
              value={searchText}
              onChange={(e) => {
                setSearchText(e.target.value);
                setShowSuggestions(true);
              }}
              onFocus={() => setShowSuggestions(true)}
              onKeyDown={(e) => {
                if (e.key === "Enter") handleSearch();
              }}
              placeholder="搜索地点，如：人民广场"
              className="w-full rounded-full bg-pink-50/50 py-2 pl-9 pr-8 text-sm text-gray-700 outline-none placeholder:text-gray-300 focus:bg-white focus:ring-2 focus:ring-pink-100"
            />
            {searchText && (
              <button
                onClick={clearSearch}
                className="absolute right-2 top-1/2 flex h-5 w-5 -translate-y-1/2 items-center justify-center rounded-full text-gray-300 hover:text-gray-500"
              >
                <X className="h-3 w-3" />
              </button>
            )}
          </div>
          <button
            onClick={handleSearch}
            disabled={searching || !searchText.trim()}
            className="flex h-8 items-center gap-1 rounded-full bg-pink-400 px-3 text-xs font-medium text-white transition-colors hover:bg-pink-500 disabled:opacity-50"
          >
            {searching ? (
              <Loader2 className="h-3 w-3 animate-spin" />
            ) : (
              <Search className="h-3 w-3" />
            )}
            搜索
          </button>
          <button
            onClick={handleLocateMe}
            className="flex h-8 w-8 items-center justify-center rounded-full bg-purple-400 text-white transition-colors hover:bg-purple-500 active:scale-95"
            aria-label="我的位置"
            title="我的位置"
          >
            <Navigation className="h-4 w-4" />
          </button>
        </div>

        {showSuggestions && suggestions.length > 0 && (
          <div className="absolute left-2 right-2 top-full z-20 mt-1 max-h-48 overflow-y-auto rounded-xl bg-white shadow-lg ring-1 ring-pink-100">
            {suggestions.map((p) => (
              <button
                key={p.name}
                onClick={() => handlePickSuggestion(p)}
                className="flex w-full items-center gap-2 px-3 py-2 text-left text-sm text-gray-700 transition-colors hover:bg-pink-50"
              >
                <MapPin className="h-4 w-4 text-pink-400" />
                <div className="flex-1 min-w-0">
                  <p className="truncate font-medium">{p.name}</p>
                  <p className="text-xs text-gray-400">{p.city}</p>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>

      <div
        ref={containerRef}
        style={{ height: `${height}px`, width: "100%" }}
        className="z-0 cursor-crosshair"
      />

      <div className="flex items-start gap-2 border-t border-pink-100 bg-pink-50/30 p-3">
        <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-pink-500" />
        <div className="flex-1 min-w-0">
          {geocoding && location ? (
            <p className="text-xs leading-relaxed text-gray-700 break-words">
              {location.address}
              <span className="ml-1 inline-flex items-center gap-0.5 text-pink-400">
                <Loader2 className="h-3 w-3 animate-spin" />
                解析中
              </span>
            </p>
          ) : location ? (
            <p className="text-xs leading-relaxed text-gray-700 break-words">
              {location.address}
              <span className="ml-1 text-gray-300">
                ({location.lat.toFixed(4)}, {location.lng.toFixed(4)})
              </span>
            </p>
          ) : (
            <p className="text-xs text-gray-400">
              👆 点击地图选点，或使用搜索 / 定位
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
