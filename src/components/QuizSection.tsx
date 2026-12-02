import React, { useState } from 'react';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Play,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { quizQuestions } from '../data/ninhBinhData';

type QuizPhase = 'start' | 'playing' | 'result';

export const QuizSection: React.FC = () => {
  const [phase, setPhase] = useState<QuizPhase>('start');
  const [currentIdx, setCurrentIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);

  const total = quizQuestions.length;
  const currentQuestion = quizQuestions[currentIdx];
  const hasAnswered = selectedOption !== null;
  const isCorrect =
    hasAnswered && selectedOption === currentQuestion.correctIndex;

  const startQuiz = () => {
    setPhase('playing');
    setCurrentIdx(0);
    setScore(0);
    setSelectedOption(null);
  };

  const handleSelect = (idx: number) => {
    if (hasAnswered) return;
    setSelectedOption(idx);
    if (idx === currentQuestion.correctIndex) {
      setScore((s) => s + 1);
    }
  };

  const handleNext = () => {
    if (currentIdx + 1 < total) {
      setCurrentIdx((i) => i + 1);
      setSelectedOption(null);
    } else {
      setPhase('result');
    }
  };

  const getRankInfo = () => {
    if (score === total) {
      return {
        title: 'Thổ địa Ninh Bình Chính hiệu',
        summary:
          'Xuất sắc tuyệt đối! Bạn nắm vững cả lịch sử Cố đô, danh thắng di sản lẫn ẩm thực đặc sản Ninh Bình.',
      };
    }
    if (score >= 3) {
      return {
        title: 'Hướng dẫn viên Nhí Tài năng',
        summary:
          'Kết quả rất ấn tượng! Chỉ cần khám phá thêm một chút nữa là bạn sẽ đạt điểm tuyệt đối.',
      };
    }
    return {
      title: 'Du khách Tập sự',
      summary:
        'Hành trình khám phá mới bắt đầu. Hãy xem lại các địa danh và món ăn phía trên rồi thử sức lại nhé.',
    };
  };

  const optionLetters = ['A', 'B', 'C', 'D'];

  return (
    <section
      id="quiz-section"
      className="py-16 md:py-24 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8"
    >
      <div className="rounded-3xl bg-emerald-950 text-stone-100 p-6 sm:p-10 md:p-12 border border-emerald-900">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-emerald-800/80 mb-8">
          <div>
            <p className="text-xs font-medium text-amber-300 mb-1">
              Trò chơi đố vui kiến thức · 5 câu hỏi
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-white">
              Thử tài Thổ địa Ninh Bình
            </h2>
          </div>

          <div className="text-sm font-semibold text-stone-200 tabular-nums shrink-0">
            Điểm hiện tại:{' '}
            <span className="font-mono text-amber-300 text-lg">
              {score}/{total}
            </span>
          </div>
        </div>

        {phase === 'start' && (
          <div className="py-6 text-center max-w-xl mx-auto space-y-5">
            <Award className="w-12 h-12 text-amber-300 mx-auto" />
            <h3 className="font-serif text-xl sm:text-2xl font-bold text-white">
              Sẵn sàng chinh phục 5 câu hỏi về đất và người Ninh Bình?
            </h3>
            <p className="text-sm sm:text-base text-emerald-100/85 leading-relaxed">
              Mỗi câu hỏi đi kèm phần giải thích ngắn gọn giúp bạn ghi nhớ kiến thức địa lý, lịch sử và ẩm thực địa phương ngay trong lúc chơi.
            </p>
            <button
              type="button"
              onClick={startQuiz}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-stone-950 bg-amber-400 hover:bg-amber-300 transition-colors"
            >
              <Play className="w-4 h-4 fill-current" />
              <span>Bắt đầu chơi</span>
            </button>
          </div>
        )}

        {phase === 'playing' && (
          <div className="space-y-6">
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs sm:text-sm text-emerald-200/90 tabular-nums">
                <span>
                  Câu {currentIdx + 1} / {total} · {currentQuestion.category}
                </span>
                <span>{Math.round(((currentIdx + 1) / total) * 100)}%</span>
              </div>
              <div className="w-full h-2 bg-emerald-900 rounded-full overflow-hidden">
                <div
                  className="h-full bg-amber-400 transition-all duration-200"
                  style={{ width: `${((currentIdx + 1) / total) * 100}%` }}
                />
              </div>
            </div>

            <h3 className="text-lg sm:text-2xl font-semibold text-white leading-snug">
              {currentQuestion.question}
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {currentQuestion.options.map((opt, idx) => {
                const isThisSelected = selectedOption === idx;
                const isThisCorrect = idx === currentQuestion.correctIndex;

                let stateClasses =
                  'bg-emerald-900/60 border-emerald-800 hover:bg-emerald-900 text-stone-100';
                if (hasAnswered) {
                  if (isThisCorrect) {
                    stateClasses =
                      'bg-emerald-700/70 border-emerald-300 text-white';
                  } else if (isThisSelected) {
                    stateClasses = 'bg-rose-900/70 border-rose-400 text-white';
                  } else {
                    stateClasses =
                      'bg-emerald-900/30 border-emerald-800/60 text-emerald-200/60';
                  }
                }

                return (
                  <button
                    key={opt}
                    type="button"
                    disabled={hasAnswered}
                    onClick={() => handleSelect(idx)}
                    className={`text-left p-4 rounded-xl border transition-colors flex items-center gap-3 ${stateClasses}`}
                  >
                    <span className="font-mono text-sm font-bold text-amber-300 w-6 shrink-0">
                      {optionLetters[idx]}.
                    </span>
                    <span className="text-sm sm:text-base font-medium flex-1">
                      {opt}
                    </span>
                    {hasAnswered && isThisCorrect && (
                      <CheckCircle2
                        className="w-5 h-5 text-emerald-300 shrink-0"
                        aria-label="Đáp án đúng"
                      />
                    )}
                    {hasAnswered && isThisSelected && !isThisCorrect && (
                      <XCircle
                        className="w-5 h-5 text-rose-300 shrink-0"
                        aria-label="Đáp án chưa đúng"
                      />
                    )}
                  </button>
                );
              })}
            </div>

            {hasAnswered && (
              <div
                className={`p-5 rounded-xl border space-y-4 ${
                  isCorrect
                    ? 'bg-emerald-900/80 border-emerald-400/50'
                    : 'bg-rose-950/60 border-rose-400/50'
                }`}
              >
                <div className="flex items-start gap-3">
                  {isCorrect ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-300 shrink-0 mt-0.5" />
                  ) : (
                    <XCircle className="w-5 h-5 text-rose-300 shrink-0 mt-0.5" />
                  )}
                  <div className="space-y-1">
                    <p className="font-bold text-sm sm:text-base text-white">
                      {isCorrect ? 'Chính xác' : 'Chưa chính xác'}
                    </p>
                    <p className="text-sm text-stone-200 leading-relaxed">
                      {currentQuestion.explanation}
                    </p>
                  </div>
                </div>

                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={handleNext}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm text-stone-950 bg-amber-400 hover:bg-amber-300 transition-colors"
                  >
                    <span>
                      {currentIdx + 1 === total ? 'Xem kết quả' : 'Câu tiếp theo'}
                    </span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {phase === 'result' && (
          <div className="py-6 text-center max-w-lg mx-auto space-y-5">
            <Award className="w-14 h-14 text-amber-300 mx-auto" />
            <div>
              <p className="text-xs font-medium text-amber-300 uppercase tracking-wider">
                Danh hiệu đạt được
              </p>
              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white mt-1">
                {getRankInfo().title}
              </h3>
            </div>
            <p className="text-sm sm:text-base text-emerald-100/90 leading-relaxed">
              {getRankInfo().summary}
            </p>
            <p className="font-mono text-2xl font-bold text-amber-300 tabular-nums">
              Tổng điểm: {score} / {total}
            </p>
            <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={startQuiz}
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl font-semibold text-sm text-stone-950 bg-amber-400 hover:bg-amber-300 transition-colors"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Chơi lại</span>
              </button>
              <a
                href="#kham-pha"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-medium text-sm text-white border border-emerald-700 hover:bg-emerald-900 transition-colors"
              >
                <span>Xem lại địa danh</span>
              </a>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
