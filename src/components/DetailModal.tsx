import React, { useEffect, useState } from 'react';
import {
  Box,
  CheckSquare,
  ChefHat,
  Compass,
  Landmark,
  MapPin,
  Square,
  Utensils,
  X,
} from 'lucide-react';
import {
  FoodItem,
  foodsData,
  PlaceItem,
} from '../data/ninhBinhData';
import { PlaceIllustration } from './PlaceIllustration';
import { Terrain3DViewer } from './Terrain3DViewer';

export type ModalTarget =
  | { kind: 'place'; place: PlaceItem }
  | { kind: 'food'; food: FoodItem }
  | null;

interface DetailModalProps {
  target: ModalTarget;
  onClose: () => void;
}

type PlaceTab = '3d' | 'culture' | 'food' | 'tips';
type FoodTab = 'taste' | 'recipe' | 'places';

export const DetailModal: React.FC<DetailModalProps> = ({ target, onClose }) => {
  const [placeTab, setPlaceTab] = useState<PlaceTab>('3d');
  const [foodTab, setFoodTab] = useState<FoodTab>('taste');
  const [checkedSteps, setCheckedSteps] = useState<Record<number, boolean>>({});
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setPlaceTab('3d');
    setFoodTab('taste');
    setCheckedSteps({});
    setTilt({ rx: 0, ry: 0 });
    setImgError(false);
  }, [target]);

  useEffect(() => {
    if (!target) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [target, onClose]);

  if (!target) return null;

  const toggleStep = (idx: number) => {
    setCheckedSteps((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  const handleStageMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -y * 12, ry: x * 16 });
  };

  const renderPlaceContent = (place: PlaceItem) => {
    const pairedFood =
      foodsData.find((f) => f.id === place.foodId) ?? foodsData[0];

    const tabs: Array<{ id: PlaceTab; label: string; icon: React.ReactNode }> = [
      { id: '3d', label: 'Góc nhìn 3D', icon: <Box className="w-4 h-4" /> },
      {
        id: 'culture',
        label: 'Lịch sử & Văn hóa',
        icon: <Landmark className="w-4 h-4" />,
      },
      {
        id: 'food',
        label: 'Đặc sản địa phương',
        icon: <Utensils className="w-4 h-4" />,
      },
      { id: 'tips', label: 'Mẹo du lịch', icon: <Compass className="w-4 h-4" /> },
    ];

    return (
      <>
        <div
          className="flex items-center gap-1.5 px-6 py-3 bg-stone-100 border-b border-stone-200 overflow-x-auto shrink-0"
          role="tablist"
        >
          {tabs.map((tab) => {
            const active = placeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setPlaceTab(tab.id)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 transition-colors ${
                  active
                    ? 'bg-white text-stone-900 shadow-sm'
                    : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                {tab.icon}
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        <div className="p-6 overflow-y-auto space-y-6">
          {placeTab === '3d' && (
            <div className="space-y-6">
              {!imgError && (
                <div className="space-y-2">
                  <p className="text-xs font-medium text-stone-500">
                    Góc nhìn không gian nổi 3D · Di chuyển chuột trên ảnh để quan sát chiều sâu
                  </p>
                  <div className="stage-3d-perspective">
                    <div
                      onMouseMove={handleStageMove}
                      onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
                      style={{
                        transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
                      }}
                      className="stage-3d-surface relative h-56 sm:h-64 rounded-2xl overflow-hidden border border-stone-200 bg-stone-900"
                    >
                      <img
                        src={place.image}
                        alt={place.name}
                        referrerPolicy="no-referrer"
                        onError={() => setImgError(true)}
                        className="w-full h-full object-cover scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />
                      <div className="stage-3d-layer absolute bottom-4 left-4 right-4 text-white">
                        <p className="text-xs text-amber-200 font-medium">
                          {place.category} · {place.location}
                        </p>
                        <p className="font-serif text-lg font-bold">
                          {place.name}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              <Terrain3DViewer
                placeId={place.id}
                placeName={place.name}
                hotspots={place.hotspots3D}
              />
            </div>
          )}

          {placeTab === 'culture' && (
            <div className="grid md:grid-cols-12 gap-6 items-start">
              <div className="md:col-span-5 space-y-4">
                <div className="aspect-[16/10] rounded-2xl overflow-hidden border border-stone-200 bg-stone-100">
                  {!imgError ? (
                    <img
                      src={place.featuredImage ?? place.image}
                      alt={place.name}
                      referrerPolicy="no-referrer"
                      onError={() => setImgError(true)}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <PlaceIllustration placeId={place.id} />
                  )}
                </div>
                <div className="space-y-2 pt-2 border-t border-stone-200">
                  <p className="text-xs uppercase tracking-wider font-semibold text-stone-500">
                    Điểm tham quan tiêu biểu
                  </p>
                  <ul className="space-y-1.5 text-sm text-stone-700">
                    {place.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span className="text-emerald-700 font-bold" aria-hidden="true">
                          ·
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="md:col-span-7 space-y-4 max-w-prose">
                <h4 className="font-serif text-2xl font-bold text-stone-900">
                  Lịch sử và Giá trị Văn hóa
                </h4>
                {place.historyParagraphs.map((paragraph, i) => (
                  <p
                    key={i}
                    className={`text-stone-700 leading-relaxed text-[15px] ${
                      i === 0
                        ? 'first-letter:text-4xl first-letter:font-serif first-letter:font-bold first-letter:float-left first-letter:mr-2.5 first-letter:leading-none first-letter:text-emerald-800'
                        : ''
                    }`}
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
          )}

          {placeTab === 'food' && renderFoodTasteAndRecipe(pairedFood)}

          {placeTab === 'tips' && (
            <div className="space-y-5">
              <div>
                <h4 className="font-serif text-2xl font-bold text-stone-900 mb-2">
                  Kinh nghiệm tham quan {place.shortName}
                </h4>
                <p className="text-sm text-stone-600">
                  Những lưu ý hữu ích dành cho học sinh và du khách lần đầu ghé thăm.
                </p>
              </div>
              <ol className="divide-y divide-stone-200 border-y border-stone-200">
                {place.travelTips.map((tip, index) => (
                  <li key={index} className="py-4 flex items-start gap-4">
                    <span className="font-mono text-sm font-bold text-emerald-800 tabular-nums pt-0.5">
                      0{index + 1}
                    </span>
                    <p className="text-sm sm:text-base text-stone-700 leading-relaxed">
                      {tip}
                    </p>
                  </li>
                ))}
              </ol>
              <p className="text-sm text-stone-600">
                <strong className="text-stone-900">Lưu ý bảo vệ di sản:</strong>{' '}
                Giữ gìn vệ sinh chung, không xả rác xuống sông hồ và không chạm vào thạch nhũ trong hang động.
              </p>
            </div>
          )}
        </div>
      </>
    );
  };

  const renderFoodTasteAndRecipe = (food: FoodItem) => (
    <div className="space-y-6">
      <div className="grid md:grid-cols-12 gap-6 items-center">
        <div className="md:col-span-5 aspect-[4/3] rounded-2xl overflow-hidden border border-stone-200 bg-amber-50">
          {!imgError ? (
            <img
              src={food.image}
              alt={food.name}
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center p-4 text-center bg-gradient-to-br from-amber-50 to-stone-100">
              <Utensils className="w-8 h-8 text-amber-700 mb-2" />
              <span className="font-serif font-bold text-stone-800">
                {food.name}
              </span>
            </div>
          )}
        </div>

        <div className="md:col-span-7 space-y-3">
          <p className="text-xs font-medium text-stone-500">
            {food.tag} · {food.origin}
          </p>
          <h4 className="font-serif text-2xl font-bold text-stone-900">
            {food.name}
          </h4>
          <p className="text-sm text-stone-700 leading-relaxed">
            <strong className="text-stone-900">Hương vị:</strong>{' '}
            {food.flavorDesc}
          </p>
          <p className="text-sm text-stone-700 leading-relaxed">
            <strong className="text-stone-900">Cách thưởng thức:</strong>{' '}
            {food.howToEnjoy}
          </p>
        </div>
      </div>

      <div className="pt-5 border-t border-stone-200 grid sm:grid-cols-2 gap-6">
        <div className="space-y-3">
          <h5 className="text-sm font-bold text-stone-900">
            Cách làm đơn giản tại nhà
          </h5>
          <div className="space-y-2">
            {food.simpleRecipe.map((step, i) => {
              const checked = !!checkedSteps[i];
              return (
                <button
                  key={i}
                  type="button"
                  onClick={() => toggleStep(i)}
                  className="w-full text-left flex items-start gap-2.5 p-2.5 rounded-lg hover:bg-stone-100 transition-colors"
                >
                  {checked ? (
                    <CheckSquare className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                  ) : (
                    <Square className="w-4 h-4 text-stone-400 shrink-0 mt-0.5" />
                  )}
                  <span
                    className={`text-sm leading-relaxed ${
                      checked ? 'line-through text-stone-400' : 'text-stone-700'
                    }`}
                  >
                    {step}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-3">
          <h5 className="text-sm font-bold text-stone-900">
            Địa điểm thưởng thức tại Ninh Bình
          </h5>
          <ul className="space-y-2 text-sm text-stone-700">
            {food.localPlaces.map((loc) => (
              <li key={loc} className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                <span>{loc}</span>
              </li>
            ))}
          </ul>
          <p className="text-sm text-stone-600 pt-2 border-t border-stone-200">
            <strong className="text-stone-900">Mẹo chọn món:</strong> {food.tip}
          </p>
        </div>
      </div>
    </div>
  );

  const renderFoodContent = (food: FoodItem) => {
    const tabs: Array<{ id: FoodTab; label: string; icon: React.ReactNode }> = [
      {
        id: 'taste',
        label: 'Hương vị & Thưởng thức',
        icon: <Utensils className="w-4 h-4" />,
      },
      {
        id: 'recipe',
        label: 'Cách làm đơn giản',
        icon: <ChefHat className="w-4 h-4" />,
      },
      {
        id: 'places',
        label: 'Địa chỉ & Mẹo hay',
        icon: <MapPin className="w-4 h-4" />,
      },
    ];

    return (
      <>
        <div
          className="flex items-center gap-1.5 px-6 py-3 bg-stone-100 border-b border-stone-200 overflow-x-auto shrink-0"
          role="tablist"
        >
          {tabs.map((tab) => {
            const active = foodTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFoodTab(tab.id)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 transition-colors ${
                  active
                    ? 'bg-white text-stone-900 shadow-sm'
                    : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                {tab.icon}
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        <div className="p-6 overflow-y-auto space-y-6">
          {foodTab === 'taste' && (
            <div className="grid md:grid-cols-12 gap-6 items-center">
              <div className="md:col-span-5 aspect-[4/3] rounded-2xl overflow-hidden border border-stone-200 bg-amber-50">
                {!imgError ? (
                  <img
                    src={food.image}
                    alt={food.name}
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-4 text-center">
                    <Utensils className="w-8 h-8 text-amber-700 mb-2" />
                    <span className="font-serif font-bold text-stone-800">
                      {food.name}
                    </span>
                  </div>
                )}
              </div>
              <div className="md:col-span-7 space-y-3">
                <p className="text-xs font-medium text-stone-500">
                  {food.tag} · {food.origin}
                </p>
                <h4 className="font-serif text-2xl font-bold text-stone-900">
                  {food.name}
                </h4>
                <p className="text-sm sm:text-base text-stone-700 leading-relaxed">
                  <strong className="text-stone-900">Mô tả hương vị:</strong>{' '}
                  {food.flavorDesc}
                </p>
                <p className="text-sm sm:text-base text-stone-700 leading-relaxed">
                  <strong className="text-stone-900">Cách thưởng thức:</strong>{' '}
                  {food.howToEnjoy}
                </p>
              </div>
            </div>
          )}

          {foodTab === 'recipe' && (
            <div className="space-y-4">
              <div>
                <h4 className="font-serif text-2xl font-bold text-stone-900">
                  Hướng dẫn làm {food.name} đơn giản
                </h4>
                <p className="text-sm text-stone-600 mt-1">
                  Nhấn vào từng bước để đánh dấu quá trình thực hành nấu món ăn.
                </p>
              </div>
              <div className="divide-y divide-stone-200 border-y border-stone-200">
                {food.simpleRecipe.map((step, i) => {
                  const checked = !!checkedSteps[i];
                  return (
                    <button
                      key={i}
                      type="button"
                      onClick={() => toggleStep(i)}
                      className="w-full text-left py-3.5 px-2 flex items-start gap-3 hover:bg-stone-50 transition-colors"
                    >
                      {checked ? (
                        <CheckSquare className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
                      ) : (
                        <Square className="w-5 h-5 text-stone-400 shrink-0 mt-0.5" />
                      )}
                      <span
                        className={`text-sm sm:text-base leading-relaxed ${
                          checked
                            ? 'line-through text-stone-400'
                            : 'text-stone-800'
                        }`}
                      >
                        {step}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {foodTab === 'places' && (
            <div className="space-y-5">
              <div>
                <h4 className="font-serif text-2xl font-bold text-stone-900">
                  Địa chỉ thưởng thức {food.name} chuẩn vị
                </h4>
                <p className="text-sm text-stone-600 mt-1">
                  Gợi ý địa điểm uy tín tại Ninh Bình dành cho du khách và đoàn học sinh.
                </p>
              </div>
              <ul className="divide-y divide-stone-200 border-y border-stone-200">
                {food.localPlaces.map((loc) => (
                  <li key={loc} className="py-3.5 flex items-center gap-3 text-sm sm:text-base text-stone-800">
                    <MapPin className="w-4 h-4 text-amber-700 shrink-0" />
                    <span>{loc}</span>
                  </li>
                ))}
              </ul>
              <p className="text-sm text-stone-700 leading-relaxed">
                <strong className="text-stone-900">Mẹo thưởng thức &amp; mua quà:</strong>{' '}
                {food.tip}
              </p>
            </div>
          )}
        </div>
      </>
    );
  };

  const title = target.kind === 'place' ? target.place.name : target.food.name;
  const subtitle =
    target.kind === 'place'
      ? `${target.place.category} · ${target.place.location}`
      : `${target.food.tag} · ${target.food.origin}`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-stone-950/70 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-4xl max-h-[90vh] bg-white rounded-2xl border border-stone-200 shadow-2xl overflow-hidden flex flex-col">
        <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-stone-200 bg-stone-50 shrink-0">
          <div className="min-w-0">
            <p className="text-xs font-medium text-stone-500 truncate">
              {subtitle}
            </p>
            <h3 className="font-serif text-xl sm:text-2xl font-bold text-stone-900 truncate">
              {title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng cửa sổ chi tiết"
            className="p-2 rounded-lg text-stone-600 hover:text-stone-900 hover:bg-stone-200/70 transition-colors shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {target.kind === 'place'
          ? renderPlaceContent(target.place)
          : renderFoodContent(target.food)}
      </div>
    </div>
  );
};
