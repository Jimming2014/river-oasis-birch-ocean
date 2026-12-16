import { useEffect, useRef } from "react";
import "leaflet/dist/leaflet.css";

export const CONTINENTS = [
  { id: "bac-my", name: "Bắc Mỹ", lat: 46, lng: -100, fact: "Có dãy Rocky và vùng Hồ Lớn. Canada, Hoa Kỳ và Mexico nằm ở đây.", climate: "Từ lạnh vùng cực đến nóng khô sa mạc phía tây nam." },
  { id: "nam-my", name: "Nam Mỹ", lat: -15, lng: -60, fact: "Có sông Amazon và dãy Andes. Brazil chiếm phần lớn phía đông.", climate: "Xích đạo nóng ẩm, phía nam mát hơn." },
  { id: "chau-au", name: "Châu Âu", lat: 50, lng: 10, fact: "Nằm phía tây lục địa Á-Âu, nhiều bán đảo và biển nội địa.", climate: "Ôn đới, phía bắc lạnh, Địa Trung Hải khô về mùa hè." },
  { id: "chau-phi", name: "Châu Phi", lat: 4, lng: 22, fact: "Có sa mạc Sahara phía bắc và rừng xích đạo quanh sông Congo.", climate: "Nóng, mưa nhiều gần xích đạo, khô ở hai vành đai sa mạc." },
  { id: "chau-a", name: "Châu Á", lat: 34, lng: 100, fact: "Châu lục rộng nhất. Có Himalaya, sông Mê Công và vùng Đông Nam Á.", climate: "Rất đa dạng: lạnh Siberia, gió mùa nhiệt đới, sa mạc Trung Á." },
  { id: "chau-uc", name: "Châu Đại Dương", lat: -25, lng: 134, fact: "Úc là đảo lục địa. Gần đó có New Zealand và nhiều đảo Thái Bình Dương.", climate: "Phần lớn Úc khô hạn, ven biển đông nam ôn hòa hơn." },
] as const;

export function WorldMap({ active, onPick }: { active: string | null; onPick: (id: string) => void }) {
  const host = useRef<HTMLDivElement>(null);
  const mapRef = useRef<{ remove: () => void; invalidateSize: () => void } | null>(null);

  useEffect(() => {
    let cancelled = false;
    const el = host.current;
    if (!el || mapRef.current) return;
    void import("leaflet").then((L) => {
      if (cancelled || !host.current || mapRef.current) return;
      const map = L.map(host.current, { worldCopyJump: true, minZoom: 2 }).setView([16, 10], 2);
      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
        maxZoom: 8,
      }).addTo(map);
      for (const c of CONTINENTS) {
        const marker = L.circleMarker([c.lat, c.lng], {
          radius: 10,
          color: "#fffdf8",
          weight: 2,
          fillColor: "#0f6e6b",
          fillOpacity: 0.95,
        }).addTo(map);
        marker.bindTooltip(c.name, { direction: "top" });
        marker.on("click", () => {
          onPick(c.id);
          map.flyTo([c.lat, c.lng], 3);
        });
      }
      mapRef.current = map;
      setTimeout(() => map.invalidateSize(), 200);
    });
    return () => {
      cancelled = true;
    };
  }, [onPick]);

  useEffect(() => {
    return () => {
      mapRef.current?.remove();
      mapRef.current = null;
    };
  }, []);

  return (
    <div>
      <div ref={host} className="z-0 h-80 w-full overflow-hidden rounded-[var(--radius-card)] ring-1 ring-line" />
      <p className="mt-1 text-xs text-muted">
        Bản đồ © OpenStreetMap. Chấm tròn là sáu châu lục — bấm để xem.
        {active ? "" : ""}
      </p>
    </div>
  );
}
