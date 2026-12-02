import React, { useEffect, useRef, useState } from 'react';
import { Pause, Play, RotateCcw, ZoomIn, ZoomOut } from 'lucide-react';
import { Hotspot3D, PlaceId } from '../data/ninhBinhData';

interface Terrain3DViewerProps {
  placeId: PlaceId;
  placeName: string;
  hotspots: Hotspot3D[];
}

interface ProjectedHotspot extends Hotspot3D {
  sx: number;
  sy: number;
  depth: number;
}

export const Terrain3DViewer: React.FC<Terrain3DViewerProps> = ({
  placeId,
  placeName,
  hotspots,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [autoRotate, setAutoRotate] = useState(true);
  const [zoom, setZoom] = useState(1.1);
  const [activeHotspotId, setActiveHotspotId] = useState<number>(
    hotspots[0]?.id ?? 1
  );
  const [projectedSpots, setProjectedSpots] = useState<ProjectedHotspot[]>([]);

  const angleRef = useRef(0.55);
  const pitchRef = useRef(0.52);
  const draggingRef = useRef(false);
  const lastPointerRef = useRef({ x: 0, y: 0 });
  const zoomRef = useRef(zoom);
  const autoRotateRef = useRef(autoRotate);

  useEffect(() => {
    zoomRef.current = zoom;
  }, [zoom]);

  useEffect(() => {
    autoRotateRef.current = autoRotate;
  }, [autoRotate]);

  useEffect(() => {
    setActiveHotspotId(hotspots[0]?.id ?? 1);
  }, [placeId, hotspots]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const gridSize = 20;
    const points: Array<{ x: number; y: number; z: number }> = [];

    for (let gx = -gridSize / 2; gx <= gridSize / 2; gx++) {
      for (let gz = -gridSize / 2; gz <= gridSize / 2; gz++) {
        let gy = 0;
        const dist = Math.sqrt(gx * gx + gz * gz);

        if (placeId === 'trang-an') {
          const river = Math.abs(gx - Math.sin(gz * 0.42) * 2.6);
          const p1 = Math.exp(-((gx - 4.2) ** 2 + (gz - 1.8) ** 2) / 5.2) * 4.4;
          const p2 = Math.exp(-((gx + 4.4) ** 2 + (gz + 2.8) ** 2) / 5.8) * 4.8;
          const p3 = Math.exp(-((gx + 2.8) ** 2 + (gz - 4.2) ** 2) / 4.2) * 3.5;
          gy =
            river < 1.65
              ? -0.3
              : p1 + p2 + p3 + Math.sin(gx * 0.8) * Math.cos(gz * 0.8) * 0.35;
        } else if (placeId === 'tam-coc') {
          const river = Math.abs(gx - Math.cos(gz * 0.38) * 2.5);
          const peakL = Math.exp(-((gx + 4.8) ** 2 + (gz - 1.5) ** 2) / 5.5) * 4.2;
          const peakR = Math.exp(-((gx - 4.6) ** 2 + (gz + 2.4) ** 2) / 5.5) * 4.0;
          gy = river < 1.5 ? -0.25 : peakL + peakR + 0.35;
        } else if (placeId === 'hang-mua') {
          const staircase =
            Math.abs(gx - Math.sin(gz * 0.7) * 0.9) < 0.9 && gz > 0 ? 0.55 : 0;
          gy = Math.exp(-(dist * dist) / 17) * 5.2 + staircase;
        } else if (placeId === 'hoa-lu') {
          const rim = dist > 5.8 ? Math.sin(gx * 0.55) * 1.2 + 2.5 : 0.1;
          const temple =
            Math.abs(gx) < 2.4 && Math.abs(gz) < 2.2 ? 0.95 : 0;
          gy = rim + temple;
        } else {
          const canopy =
            (Math.sin(gx * 0.45) + Math.cos(gz * 0.45) + 2) * 1.1;
          const ancientTree =
            Math.exp(-(gx * gx + gz * gz) / 2.2) * 2.2;
          gy = canopy + ancientTree;
        }

        points.push({ x: gx, y: gy, z: gz });
      }
    }

    let animId = 0;
    let frameCount = 0;

    const projectPoint = (
      x: number,
      y: number,
      z: number,
      width: number,
      height: number
    ) => {
      const cosA = Math.cos(angleRef.current);
      const sinA = Math.sin(angleRef.current);
      const cosP = Math.cos(pitchRef.current);
      const sinP = Math.sin(pitchRef.current);
      const scale = (Math.min(width, height) / 22) * zoomRef.current;

      const rx = x * cosA - z * sinA;
      const rz = x * sinA + z * cosA;
      const ry = y * cosP - rz * sinP;
      const depth = y * sinP + rz * cosP + 26;
      const perspective = 26 / Math.max(8, depth);

      return {
        sx: width / 2 + rx * scale * perspective * 1.15,
        sy: height * 0.68 - ry * scale * perspective * 1.15,
        depth,
      };
    };

    const draw = () => {
      const rect = canvas.getBoundingClientRect();
      const width = rect.width || 640;
      const height = rect.height || 320;
      const dpr = window.devicePixelRatio || 1;

      if (
        canvas.width !== Math.round(width * dpr) ||
        canvas.height !== Math.round(height * dpr)
      ) {
        canvas.width = Math.round(width * dpr);
        canvas.height = Math.round(height * dpr);
      }

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, width, height);

      if (autoRotateRef.current && !draggingRef.current) {
        angleRef.current += 0.0065;
      }

      const projected = points.map((pt) => ({
        ...projectPoint(pt.x, pt.y, pt.z, width, height),
        h: pt.y,
      }));

      const rowLen = gridSize + 1;
      for (let i = 0; i < gridSize; i++) {
        for (let j = 0; j < gridSize; j++) {
          const p1 = projected[i * rowLen + j];
          const p2 = projected[(i + 1) * rowLen + j];
          const p3 = projected[(i + 1) * rowLen + (j + 1)];
          const p4 = projected[i * rowLen + (j + 1)];
          const avgH = (p1.h + p2.h + p3.h + p4.h) / 4;

          ctx.beginPath();
          ctx.moveTo(p1.sx, p1.sy);
          ctx.lineTo(p2.sx, p2.sy);
          ctx.lineTo(p3.sx, p3.sy);
          ctx.lineTo(p4.sx, p4.sy);
          ctx.closePath();

          if (avgH < 0.05) {
            ctx.fillStyle = 'rgba(13, 148, 136, 0.62)';
            ctx.strokeStyle = 'rgba(94, 234, 212, 0.35)';
          } else if (avgH > 2.4) {
            ctx.fillStyle =
              placeId === 'tam-coc'
                ? 'rgba(217, 119, 6, 0.72)'
                : 'rgba(245, 158, 11, 0.75)';
            ctx.strokeStyle = 'rgba(253, 230, 138, 0.6)';
          } else if (placeId === 'tam-coc' && avgH < 0.6) {
            ctx.fillStyle = 'rgba(234, 179, 8, 0.65)';
            ctx.strokeStyle = 'rgba(254, 240, 138, 0.45)';
          } else {
            ctx.fillStyle = 'rgba(16, 185, 129, 0.56)';
            ctx.strokeStyle = 'rgba(110, 231, 183, 0.42)';
          }

          ctx.fill();
          ctx.lineWidth = 0.75;
          ctx.stroke();
        }
      }

      ctx.restore();

      frameCount++;
      if (frameCount % 2 === 0) {
        const nextSpots = hotspots.map((hs) => {
          const pos = projectPoint(hs.x3d, hs.y3d, hs.z3d, width, height);
          return {
            ...hs,
            sx: pos.sx,
            sy: pos.sy,
            depth: pos.depth,
          };
        });
        setProjectedSpots(nextSpots);
      }

      animId = requestAnimationFrame(draw);
    };

    animId = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(animId);
  }, [placeId, hotspots]);

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    draggingRef.current = true;
    lastPointerRef.current = { x: e.clientX, y: e.clientY };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!draggingRef.current) return;
    const dx = e.clientX - lastPointerRef.current.x;
    const dy = e.clientY - lastPointerRef.current.y;
    angleRef.current += dx * 0.01;
    pitchRef.current = Math.max(0.22, Math.min(1.12, pitchRef.current + dy * 0.008));
    lastPointerRef.current = { x: e.clientX, y: e.clientY };
  };

  const handlePointerUp = () => {
    draggingRef.current = false;
  };

  const resetCamera = () => {
    angleRef.current = 0.55;
    pitchRef.current = 0.52;
    setZoom(1.1);
    setAutoRotate(true);
  };

  const selectedHotspot =
    hotspots.find((h) => h.id === activeHotspotId) ?? hotspots[0];

  return (
    <div className="space-y-4">
      <div className="relative rounded-2xl overflow-hidden bg-stone-950 border border-stone-800">
        <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 border-b border-stone-800 bg-stone-900/90 text-stone-100">
          <div className="min-w-0">
            <p className="text-xs text-stone-400">
              Mô hình địa hình 3D · Kéo thả để xoay 360°
            </p>
            <h4 className="text-sm font-semibold text-white truncate">
              {placeName}
            </h4>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => setZoom((z) => Math.max(0.75, +(z - 0.15).toFixed(2)))}
              aria-label="Thu nhỏ mô hình 3D"
              className="p-2 rounded-lg bg-stone-800 hover:bg-stone-700 text-stone-200 transition-colors"
            >
              <ZoomOut className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setZoom((z) => Math.min(1.6, +(z + 0.15).toFixed(2)))}
              aria-label="Phóng to mô hình 3D"
              className="p-2 rounded-lg bg-stone-800 hover:bg-stone-700 text-stone-200 transition-colors"
            >
              <ZoomIn className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setAutoRotate((v) => !v)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-stone-800 hover:bg-stone-700 text-xs font-medium text-stone-100 transition-colors whitespace-nowrap"
            >
              {autoRotate ? (
                <>
                  <Pause className="w-3.5 h-3.5" />
                  <span>Tạm dừng</span>
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5" />
                  <span>Tự xoay</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={resetCamera}
              aria-label="Đặt lại góc nhìn 3D"
              className="p-2 rounded-lg bg-stone-800 hover:bg-stone-700 text-stone-200 transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="relative h-72 sm:h-80 w-full select-none">
          <canvas
            ref={canvasRef}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            className="w-full h-full block cursor-grab active:cursor-grabbing touch-none"
          />

          {/* Các điểm tham quan 3D gắn trực tiếp lên tọa độ địa hình */}
          {projectedSpots.map((spot) => {
            const isSelected = spot.id === activeHotspotId;
            return (
              <button
                key={spot.id}
                type="button"
                onClick={() => setActiveHotspotId(spot.id)}
                style={{
                  transform: `translate3d(${spot.sx}px, ${spot.sy}px, 0) translate(-50%, -50%)`,
                }}
                aria-label={`Điểm tham quan ${spot.id}: ${spot.title}`}
                className={`absolute top-0 left-0 w-7 h-7 rounded-full text-xs font-bold tabular-nums flex items-center justify-center transition-colors shadow-md border ${
                  isSelected
                    ? 'bg-amber-400 text-stone-950 border-white z-20 scale-110'
                    : 'bg-emerald-700 text-white border-emerald-200 hover:bg-emerald-600 z-10'
                }`}
              >
                {spot.id}
              </button>
            );
          })}
        </div>
      </div>

      {/* Bảng chọn điểm dừng 3D & chú thích kiến thức */}
      <div className="flex flex-wrap gap-2">
        {hotspots.map((hs) => {
          const isSelected = hs.id === activeHotspotId;
          return (
            <button
              key={hs.id}
              type="button"
              onClick={() => setActiveHotspotId(hs.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors border whitespace-nowrap ${
                isSelected
                  ? 'bg-emerald-800 text-white border-emerald-800'
                  : 'bg-stone-100 text-stone-700 border-stone-200 hover:bg-stone-200'
              }`}
            >
              <span className="tabular-nums mr-1.5">{hs.id}.</span>
              {hs.title}
            </button>
          );
        })}
      </div>

      {selectedHotspot && (
        <div className="p-4 rounded-xl bg-stone-50 border border-stone-200 text-sm text-stone-700 leading-relaxed">
          <p className="font-semibold text-stone-900 mb-1">
            {selectedHotspot.id}. {selectedHotspot.title}
          </p>
          <p>{selectedHotspot.desc}</p>
        </div>
      )}
    </div>
  );
};
