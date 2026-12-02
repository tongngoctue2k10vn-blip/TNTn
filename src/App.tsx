import React, { useMemo, useState } from 'react';
import {
  ArrowUp,
  ArrowUpRight,
  Compass,
  Menu,
  Search,
  Utensils,
  X,
} from 'lucide-react';
import {
  FoodItem,
  foodsData,
  HERO_IMAGE_PATH,
  PlaceId,
  PlaceItem,
  placesData,
} from './data/ninhBinhData';
import { PlaceIllustration } from './components/PlaceIllustration';
import { DetailModal, ModalTarget } from './components/DetailModal';
import { QuizSection } from './components/QuizSection';

export default function App() {
  const [activeFilter, setActiveFilter] = useState<'all' | PlaceId>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [modalTarget, setModalTarget] = useState<ModalTarget>(null);
  const [heroImgError, setHeroImgError] = useState(false);
  const [failedPlaceIds, setFailedPlaceIds] = useState<Record<string, boolean>>(
    {}
  );
  const [failedFoodIds, setFailedFoodIds] = useState<Record<string, boolean>>(
    {}
  );

  const filteredPlaces = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return placesData.filter((place) => {
      const matchesTab = activeFilter === 'all' || place.id === activeFilter;
      const matchesQuery =
        !q ||
        place.name.toLowerCase().includes(q) ||
        place.mustTryFood.toLowerCase().includes(q) ||
        place.highlights.some((h) => h.toLowerCase().includes(q));
      return matchesTab && matchesQuery;
    });
  }, [activeFilter, searchQuery]);

  const jumpToPlace = (placeId: PlaceId) => {
    setActiveFilter(placeId);
    setSearchQuery('');
    setMobileMenuOpen(false);
    const el = document.getElementById('kham-pha');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  const openPlaceDetail = (place: PlaceItem) => {
    setModalTarget({ kind: 'place', place });
  };

  const openFoodDetail = (food: FoodItem) => {
    setModalTarget({ kind: 'food', food });
  };

  const resetFilters = () => {
    setActiveFilter('all');
    setSearchQuery('');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FBF9F5] text-stone-900">
      {/* Header: 3-zone top bar contract */}
      <header className="sticky top-0 z-40 bg-[#FBF9F5]/95 backdrop-blur-md border-b border-stone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          <a
            href="#hero"
            className="font-serif text-xl font-bold tracking-tight text-emerald-900 whitespace-nowrap shrink-0"
          >
            Ninh Bình
          </a>

          <nav
            aria-label="Điều hướng chính"
            className="hidden lg:flex items-center gap-6 text-sm font-medium text-stone-700"
          >
            <button
              type="button"
              onClick={() => jumpToPlace('trang-an')}
              className="hover:text-emerald-800 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Tràng An
            </button>
            <button
              type="button"
              onClick={() => jumpToPlace('tam-coc')}
              className="hover:text-emerald-800 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Tam Cốc
            </button>
            <button
              type="button"
              onClick={() => jumpToPlace('hang-mua')}
              className="hover:text-emerald-800 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Hang Múa
            </button>
            <button
              type="button"
              onClick={() => jumpToPlace('hoa-lu')}
              className="hover:text-emerald-800 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Hoa Lư
            </button>
            <a
              href="#am-thuc"
              className="hover:text-emerald-800 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Ẩm thực
            </a>
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <a
              href="#quiz-section"
              className="hidden sm:inline-flex items-center px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold text-white bg-emerald-800 hover:bg-emerald-900 transition-colors whitespace-nowrap shrink-0"
            >
              Trò chơi đố vui
            </a>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label={mobileMenuOpen ? 'Đóng menu' : 'Mở menu'}
              className="lg:hidden p-2 rounded-lg text-stone-700 hover:bg-stone-200/70 transition-colors"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-stone-200 bg-white px-4 py-4 space-y-3">
            <div className="grid grid-cols-2 gap-2">
              {placesData.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => jumpToPlace(p.id)}
                  className="text-left px-3 py-2.5 rounded-lg bg-stone-100 hover:bg-stone-200 text-sm font-medium text-stone-800"
                >
                  {p.shortName}
                </button>
              ))}
              <a
                href="#am-thuc"
                onClick={() => setMobileMenuOpen(false)}
                className="text-left px-3 py-2.5 rounded-lg bg-amber-50 text-sm font-medium text-amber-900"
              >
                Góc Ẩm thực
              </a>
            </div>
            <a
              href="#quiz-section"
              onClick={() => setMobileMenuOpen(false)}
              className="block w-full text-center py-2.5 rounded-lg bg-emerald-800 text-white text-sm font-semibold"
            >
              Trò chơi đố vui: Thử tài Thổ địa
            </a>
          </div>
        )}
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section
          id="hero"
          className="relative bg-stone-900 text-white overflow-hidden"
        >
          <div className="max-w-7xl mx-auto grid lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-6 px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-24 flex flex-col justify-center space-y-6">
              <p className="text-xs sm:text-sm font-medium text-amber-300">
                Hành trình Di sản Văn hóa và Thiên nhiên · Tỉnh Ninh Bình
              </p>

              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight text-white">
                Chạm vào Di sản, Khám phá Ninh Bình
              </h1>

              <p className="text-base sm:text-lg text-stone-300 max-w-xl leading-relaxed">
                Lướt thuyền trên dòng sông ngọc bích Tràng An, ngắm mùa lúa chín Tam Cốc, tìm hiểu 1.000 năm Cố đô Hoa Lư và thưởng thức tinh hoa ẩm thực đất cố đô.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <a
                  href="#kham-pha"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-stone-950 bg-amber-400 hover:bg-amber-300 transition-colors whitespace-nowrap"
                >
                  <span>Bắt đầu hành trình</span>
                  <Compass className="w-4 h-4" />
                </a>
                <a
                  href="#am-thuc"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl font-medium text-stone-100 border border-stone-700 hover:bg-stone-800 transition-colors whitespace-nowrap"
                >
                  <span>Khám phá ẩm thực</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-6 relative min-h-[280px] sm:min-h-[360px] lg:min-h-full">
              {!heroImgError ? (
                <img
                  src={HERO_IMAGE_PATH}
                  alt="Danh thắng Tràng An Ninh Bình với núi đá vôi và thuyền nan trên sông"
                  referrerPolicy="no-referrer"
                  onError={() => setHeroImgError(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <PlaceIllustration
                  placeId="trang-an"
                  className="w-full h-full object-cover"
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-stone-900/80 via-transparent to-transparent lg:bg-gradient-to-r lg:from-stone-900 lg:via-stone-900/20 lg:to-transparent" />
            </div>
          </div>

          {/* 3-stat proof strip */}
          <div className="border-t border-stone-800 bg-stone-950/70">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-8 text-sm">
              <div className="flex items-baseline gap-3">
                <span className="font-mono text-2xl font-bold text-amber-300 tabular-nums">
                  2014
                </span>
                <span className="text-stone-300">
                  Tràng An được UNESCO ghi danh Di sản Kép Thế giới
                </span>
              </div>
              <div className="flex items-baseline gap-3">
                <span className="font-mono text-2xl font-bold text-emerald-300 tabular-nums">
                  486
                </span>
                <span className="text-stone-300">
                  Bậc đá dẫn lên đỉnh Ngọa Long ngắm toàn cảnh Tam Cốc
                </span>
              </div>
              <div className="flex items-baseline gap-3">
                <span className="font-mono text-2xl font-bold text-stone-100 tabular-nums">
                  968
                </span>
                <span className="text-stone-300">
                  Năm Đinh Tiên Hoàng lập nước Đại Cồ Việt tại Hoa Lư
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Khu vực Khám phá Tương tác */}
        <section
          id="kham-pha"
          className="py-16 md:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
        >
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
            <div className="max-w-2xl space-y-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-emerald-800">
                Bản đồ Khám phá Tương tác
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-stone-900">
                5 Địa danh Tiêu biểu tại Ninh Bình
              </h2>
              <p className="text-stone-600 text-sm sm:text-base leading-relaxed">
                Chọn từng địa điểm để lọc nhanh ngay trên trang, sau đó nhấn{' '}
                <strong className="text-stone-900">Xem chi tiết</strong> để mở
                mô hình địa hình 3D tương tác, lịch sử văn hóa và mẹo du lịch.
              </p>
            </div>

            <div className="relative w-full lg:w-72 shrink-0">
              <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Tìm địa danh hoặc món ăn..."
                aria-label="Tìm kiếm địa danh hoặc món ăn"
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-stone-300 bg-white text-sm text-stone-900 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-emerald-700"
              />
            </div>
          </div>

          {/* Segmented filter tabs */}
          <div
            className="inline-flex flex-wrap items-center gap-1 p-1.5 bg-stone-200/75 rounded-xl mb-10"
            role="group"
            aria-label="Lọc theo địa điểm"
          >
            <button
              type="button"
              onClick={() => setActiveFilter('all')}
              className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                activeFilter === 'all'
                  ? 'bg-white text-stone-900 shadow-sm'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              Tất cả địa điểm
            </button>
            {placesData.map((place) => (
              <button
                key={place.id}
                type="button"
                onClick={() => setActiveFilter(place.id)}
                className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                  activeFilter === place.id
                    ? 'bg-white text-stone-900 shadow-sm'
                    : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                {place.shortName}
              </button>
            ))}
          </div>

          {filteredPlaces.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {filteredPlaces.map((place) => {
                const isPlaceBroken = !!failedPlaceIds[place.id];
                return (
                  <article
                    key={place.id}
                    className="bg-white rounded-2xl border border-stone-200 overflow-hidden flex flex-col transition-transform duration-200 hover:-translate-y-1"
                  >
                    <div className="aspect-[16/10] bg-stone-100 border-b border-stone-200 overflow-hidden">
                      {!isPlaceBroken ? (
                        <img
                          src={place.image}
                          alt={place.name}
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setFailedPlaceIds((prev) => ({
                              ...prev,
                              [place.id]: true,
                            }))
                          }
                          className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                        />
                      ) : (
                        <PlaceIllustration
                          placeId={place.id}
                          className="w-full h-full object-cover"
                        />
                      )}
                    </div>

                  <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                    <div className="space-y-3">
                      <p className="text-xs font-medium text-stone-500">
                        {place.category} · {place.location} · Mô hình 3D
                      </p>
                      <h3 className="font-serif text-xl font-bold text-stone-900 leading-snug">
                        {place.name}
                      </h3>
                      <p className="text-sm text-stone-600 leading-relaxed">
                        {place.summary}
                      </p>

                      <div className="pt-2 border-t border-stone-100 space-y-1.5">
                        <p className="text-xs font-semibold text-emerald-800">
                          Điểm tham quan nổi bật
                        </p>
                        <ul className="space-y-1 text-sm text-stone-700">
                          {place.highlights.map((item) => (
                            <li key={item} className="flex items-start gap-2">
                              <span
                                className="text-emerald-700 font-bold"
                                aria-hidden="true"
                              >
                                ·
                              </span>
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-stone-200 space-y-4">
                      <div className="text-sm">
                        <span className="text-xs font-semibold text-amber-800 block">
                          Món ăn đặc sản phải thử
                        </span>
                        <span className="font-semibold text-stone-900">
                          {place.mustTryFood}
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={() => openPlaceDetail(place)}
                        className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl font-semibold text-sm text-white bg-emerald-800 hover:bg-emerald-900 transition-colors whitespace-nowrap"
                      >
                        <span>Xem chi tiết &amp; 3D</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </button>
                    </div>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="text-center py-14 bg-white rounded-2xl border border-stone-200 space-y-3">
              <p className="font-serif text-xl font-bold text-stone-900">
                Không tìm thấy địa điểm phù hợp
              </p>
              <p className="text-sm text-stone-600">
                Hãy thử từ khóa khác hoặc đặt lại bộ lọc để xem toàn bộ danh thắng.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="px-5 py-2 rounded-xl bg-emerald-800 text-white text-sm font-semibold hover:bg-emerald-900 transition-colors"
              >
                Xem tất cả địa điểm
              </button>
            </div>
          )}
        </section>

        {/* Góc Ẩm thực Đặc sắc */}
        <section
          id="am-thuc"
          className="py-16 md:py-20 bg-[#F3EFE6] border-y border-stone-200"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-10 space-y-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-amber-800">
                Tinh hoa Ẩm thực Đất Cố đô
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-stone-900">
                Góc Ẩm thực Đặc sắc Ninh Bình
              </h2>
              <p className="text-stone-600 text-sm sm:text-base leading-relaxed">
                Khám phá hương vị đặc trưng của ẩm thực núi rừng và đồng quê Ninh Bình cùng gợi ý quán ngon tại địa phương và công thức chế biến đơn giản.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {foodsData.map((food) => {
                const isBroken = !!failedFoodIds[food.id];
                return (
                  <article
                    key={food.id}
                    className="bg-white rounded-2xl border border-stone-200 overflow-hidden flex flex-col transition-transform duration-200 hover:-translate-y-1"
                  >
                    <div className="aspect-[4/3] bg-amber-50 border-b border-stone-200 overflow-hidden">
                      {!isBroken ? (
                        <img
                          src={food.image}
                          alt={food.name}
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setFailedFoodIds((prev) => ({
                              ...prev,
                              [food.id]: true,
                            }))
                          }
                          className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                        />
                      ) : (
                        <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-amber-50 to-stone-100">
                          <Utensils className="w-8 h-8 text-amber-700 mb-2" />
                          <span className="font-serif font-bold text-stone-800">
                            {food.name}
                          </span>
                        </div>
                      )}
                    </div>

                    <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                      <div className="space-y-2.5">
                        <p className="text-xs font-medium text-stone-500">
                          {food.tag} · {food.origin}
                        </p>
                        <h3 className="font-serif text-xl font-bold text-stone-900">
                          {food.name}
                        </h3>
                        <p className="text-sm text-stone-600 leading-relaxed">
                          {food.shortDesc}
                        </p>

                        <div className="pt-2 border-t border-stone-100 space-y-1">
                          <p className="text-xs font-semibold text-amber-800">
                            Địa điểm thưởng thức gợi ý
                          </p>
                          <ul className="space-y-1 text-xs sm:text-sm text-stone-700">
                            {food.localPlaces.slice(0, 2).map((loc) => (
                              <li key={loc} className="flex items-start gap-2">
                                <span
                                  className="text-amber-700 font-bold"
                                  aria-hidden="true"
                                >
                                  ·
                                </span>
                                <span>{loc}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => openFoodDetail(food)}
                        className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl font-semibold text-sm text-stone-900 bg-amber-100 hover:bg-amber-200 transition-colors whitespace-nowrap"
                      >
                        <Utensils className="w-4 h-4" />
                        <span>Xem hương vị &amp; Cách làm</span>
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Mini-game Thử tài Thổ địa */}
        <QuizSection />
      </main>

      {/* Footer: Student project info */}
      <footer className="bg-stone-900 text-stone-300 border-t border-stone-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid md:grid-cols-3 gap-8 items-start">
            <div className="space-y-3">
              <p className="font-serif text-xl font-bold text-white">
                Ninh Bình · Miền Di Sản
              </p>
              <p className="text-sm text-stone-400 leading-relaxed">
                Website tương tác giới thiệu vẻ đẹp thiên nhiên, bề dày lịch sử Cố đô Hoa Lư và tinh hoa ẩm thực tỉnh Ninh Bình, Việt Nam.
              </p>
            </div>

            <div className="space-y-2.5 text-sm">
              <h4 className="font-semibold text-white">Chuyên mục chính</h4>
              <ul className="space-y-1.5 text-stone-400">
                <li>
                  <a href="#kham-pha" className="hover:text-white transition-colors">
                    5 Địa danh Du lịch nổi bật
                  </a>
                </li>
                <li>
                  <a href="#am-thuc" className="hover:text-white transition-colors">
                    Góc Ẩm thực đặc sản
                  </a>
                </li>
                <li>
                  <a
                    href="#quiz-section"
                    className="hover:text-white transition-colors"
                  >
                    Mini-game Thử tài Thổ địa
                  </a>
                </li>
              </ul>
            </div>

            <div className="space-y-2 text-sm">
              <p className="text-xs font-semibold uppercase tracking-wider text-amber-300">
                Dự án Học tập của Học sinh
              </p>
              <p className="font-semibold text-white">
                Môn Giáo dục Địa phương, Lịch sử &amp; Tin học
              </p>
              <p className="text-stone-400 leading-relaxed">
                Thực hiện bởi Nhóm Học sinh Yêu Di sản Việt Nam · Năm học 2026. Phục vụ học tập, tra cứu và trải nghiệm văn hóa địa phương.
              </p>
            </div>
          </div>

          <div className="mt-10 pt-6 border-t border-stone-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-400">
            <p>
              © 2026 Dự án Học tập Khám phá Du lịch và Ẩm thực Tỉnh Ninh Bình.
            </p>
            <a
              href="#hero"
              className="inline-flex items-center gap-1.5 text-amber-300 hover:text-amber-200 font-medium"
            >
              <span>Về đầu trang</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </footer>

      <DetailModal target={modalTarget} onClose={() => setModalTarget(null)} />
    </div>
  );
}
