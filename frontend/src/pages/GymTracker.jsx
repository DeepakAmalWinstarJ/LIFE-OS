import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Dumbbell,
  Play,
  CheckCircle2,
  Calendar,
  Flame,
  Activity,
  Award,
  Plus,
  Trash2,
  Clock,
  Zap,
  TrendingUp,
  X,
  Scale,
  Sparkles,
  ChevronRight,
  RotateCcw,
  Pause,
} from 'lucide-react';
import GlassCard from '../components/common/GlassCard';
import ProgressBar from '../components/common/ProgressBar';
import { useAppData } from '../context/AppDataContext';

// 7-DAY WORKOUT SCHEDULE DATA
const WEEKLY_PLAN = [
  {
    day: 'Monday',
    shortDay: 'M',
    title: 'Chest + Triceps',
    category: 'Push Day',
    color: 'bg-[#181C25] text-emerald-400 border-2 border-black',
    startTime: '04:45 PM',
    endTime: '06:00 PM',
    durationMinutes: 75,
    exercises: [
      { id: 'ex1', name: 'Bench Press', target: 'Chest', defaultSets: 4, defaultReps: '8-12', weightKg: 75 },
      { id: 'ex2', name: 'Incline Dumbbell Press', target: 'Upper Chest', defaultSets: 3, defaultReps: '10-12', weightKg: 24 },
      { id: 'ex3', name: 'Chest Fly', target: 'Chest', defaultSets: 3, defaultReps: '12-15', weightKg: 16 },
      { id: 'ex4', name: 'Push-ups', target: 'Chest & Core', defaultSets: 3, defaultReps: '15', weightKg: 0 },
      { id: 'ex5', name: 'Tricep Pushdown', target: 'Triceps', defaultSets: 3, defaultReps: '12', weightKg: 25 },
      { id: 'ex6', name: 'Overhead Tricep Extension', target: 'Triceps', defaultSets: 3, defaultReps: '12', weightKg: 20 },
    ],
    cardio: '10 Minutes Treadmill',
    isRest: false,
  },
  {
    day: 'Tuesday',
    shortDay: 'T',
    title: 'Back + Biceps',
    category: 'Pull Day',
    color: 'bg-[#181C25] text-blue-400 border-2 border-black',
    startTime: '04:45 PM',
    endTime: '06:00 PM',
    durationMinutes: 75,
    exercises: [
      { id: 'ex7', name: 'Lat Pulldown', target: 'Lats & Upper Back', defaultSets: 4, defaultReps: '10', weightKg: 60 },
      { id: 'ex8', name: 'Seated Cable Row', target: 'Mid Back', defaultSets: 3, defaultReps: '10', weightKg: 55 },
      { id: 'ex9', name: 'Barbell Row', target: 'Back', defaultSets: 3, defaultReps: '10', weightKg: 50 },
      { id: 'ex10', name: 'Face Pull', target: 'Rear Delts', defaultSets: 3, defaultReps: '15', weightKg: 20 },
      { id: 'ex11', name: 'Dumbbell Curl', target: 'Biceps', defaultSets: 3, defaultReps: '12', weightKg: 14 },
      { id: 'ex12', name: 'Hammer Curl', target: 'Brachialis', defaultSets: 3, defaultReps: '12', weightKg: 14 },
    ],
    cardio: '10 Minutes Walking',
    isRest: false,
  },
  {
    day: 'Wednesday',
    shortDay: 'W',
    title: 'Legs + Core',
    category: 'Legs',
    color: 'bg-[#181C25] text-amber-400 border-2 border-black',
    startTime: '04:45 PM',
    endTime: '06:00 PM',
    durationMinutes: 75,
    exercises: [
      { id: 'ex13', name: 'Squats', target: 'Quads & Glutes', defaultSets: 4, defaultReps: '10', weightKg: 80 },
      { id: 'ex14', name: 'Leg Press', target: 'Quads', defaultSets: 3, defaultReps: '12', weightKg: 120 },
      { id: 'ex15', name: 'Leg Extension', target: 'Quads', defaultSets: 3, defaultReps: '12', weightKg: 45 },
      { id: 'ex16', name: 'Hamstring Curl', target: 'Hamstrings', defaultSets: 3, defaultReps: '12', weightKg: 40 },
      { id: 'ex17', name: 'Standing Calf Raise', target: 'Calves', defaultSets: 4, defaultReps: '15', weightKg: 60 },
      { id: 'ex18', name: 'Plank', target: 'Core', defaultSets: 3, defaultReps: '60 sec', weightKg: 0 },
      { id: 'ex19', name: 'Leg Raises', target: 'Lower Abs', defaultSets: 3, defaultReps: '15', weightKg: 0 },
      { id: 'ex20', name: 'Russian Twists', target: 'Obliques', defaultSets: 3, defaultReps: '20', weightKg: 10 },
    ],
    isRest: false,
  },
  {
    day: 'Thursday',
    shortDay: 'T',
    title: 'Rest Day',
    category: 'Recovery',
    color: 'bg-[#181C25] text-slate-400 border-2 border-black',
    durationMinutes: 30,
    exercises: [],
    cardio: '30 Mins Walking, Mobility, Foam Rolling',
    isRest: true,
  },
  {
    day: 'Friday',
    shortDay: 'F',
    title: 'Shoulders + Abs',
    category: 'Shoulders',
    color: 'bg-[#181C25] text-purple-400 border-2 border-black',
    startTime: '04:45 PM',
    endTime: '06:00 PM',
    durationMinutes: 75,
    exercises: [
      { id: 'ex21', name: 'Overhead Press', target: 'Shoulders', defaultSets: 4, defaultReps: '10', weightKg: 40 },
      { id: 'ex22', name: 'Lateral Raise', target: 'Side Delts', defaultSets: 3, defaultReps: '15', weightKg: 10 },
      { id: 'ex23', name: 'Front Raise', target: 'Front Delts', defaultSets: 3, defaultReps: '12', weightKg: 10 },
      { id: 'ex24', name: 'Rear Delt Fly', target: 'Rear Delts', defaultSets: 3, defaultReps: '15', weightKg: 12 },
      { id: 'ex25', name: 'Shrugs', target: 'Traps', defaultSets: 3, defaultReps: '15', weightKg: 28 },
      { id: 'ex26', name: 'Crunches', target: 'Abs', defaultSets: 3, defaultReps: '20', weightKg: 0 },
      { id: 'ex27', name: 'Bicycle Crunch', target: 'Obliques', defaultSets: 3, defaultReps: '20', weightKg: 0 },
    ],
    isRest: false,
  },
  {
    day: 'Saturday',
    shortDay: 'S',
    title: 'Arms + Full Body',
    category: 'Arms',
    color: 'bg-[#181C25] text-orange-400 border-2 border-black',
    startTime: '04:45 PM',
    endTime: '06:00 PM',
    durationMinutes: 75,
    exercises: [
      { id: 'ex28', name: 'Barbell Curl', target: 'Biceps', defaultSets: 3, defaultReps: '12', weightKg: 30 },
      { id: 'ex29', name: 'Hammer Curl', target: 'Forearms', defaultSets: 3, defaultReps: '12', weightKg: 14 },
      { id: 'ex30', name: 'Tricep Pushdown', target: 'Triceps', defaultSets: 3, defaultReps: '12', weightKg: 25 },
      { id: 'ex31', name: 'Skull Crushers', target: 'Triceps', defaultSets: 3, defaultReps: '12', weightKg: 25 },
      { id: 'ex32', name: 'Push-ups', target: 'Chest', defaultSets: 3, defaultReps: '15', weightKg: 0 },
      { id: 'ex33', name: 'Pull-ups', target: 'Back', defaultSets: 3, defaultReps: '10', weightKg: 0 },
      { id: 'ex34', name: 'Farmer Walk', target: 'Grip & Core', defaultSets: 3, defaultReps: '3 Rounds', weightKg: 24 },
    ],
    cardio: '15 Minutes Incline Walk',
    isRest: false,
  },
  {
    day: 'Sunday',
    shortDay: 'S',
    title: 'Rest Day',
    category: 'Recovery',
    color: 'bg-[#181C25] text-slate-400 border-2 border-black',
    durationMinutes: 30,
    exercises: [],
    cardio: 'Walking (30 Mins), Yoga, Recovery, Meal Prep',
    isRest: true,
  },
];

export const GymTracker = () => {
  const { gymWorkouts, saveGymWorkout, deleteGymWorkout, selectedDate, showToast } = useAppData();

  const currentDayIndex = new Date().getDay() === 0 ? 6 : new Date().getDay() - 1;
  const [selectedPlanIndex, setSelectedPlanIndex] = useState(currentDayIndex);
  const activePlan = WEEKLY_PLAN[selectedPlanIndex];

  const [completedExercises, setCompletedExercises] = useState({});
  const [activeExerciseModal, setActiveExerciseModal] = useState(null);
  const [bodyWeight, setBodyWeight] = useState(65);

  const [restSeconds, setRestSeconds] = useState(30);
  const [restTimerRunning, setRestTimerRunning] = useState(false);
  const [showSummaryModal, setShowSummaryModal] = useState(false);

  useEffect(() => {
    let timer = null;
    if (restTimerRunning && restSeconds > 0) {
      timer = setInterval(() => {
        setRestSeconds((prev) => prev - 1);
      }, 1000);
    } else if (restSeconds === 0) {
      setRestTimerRunning(false);
      showToast('Rest time completed! Time for next set 💪');
    }
    return () => clearInterval(timer);
  }, [restTimerRunning, restSeconds, showToast]);

  const toggleExerciseCheck = (exId) => {
    const nextState = !completedExercises[exId];
    setCompletedExercises((prev) => ({ ...prev, [exId]: nextState }));

    if (nextState) {
      showToast('Completed set! Rest timer started (30s) ⏳');
      setRestSeconds(30);
      setRestTimerRunning(true);
    }
  };

  const handleResetChecklist = () => {
    setCompletedExercises({});
    setRestSeconds(30);
    setRestTimerRunning(false);
    showToast('Exercise checklist reset & unchecked!');
  };

  const totalExercisesCount = activePlan.exercises.length || 1;
  const completedCount = Object.values(completedExercises).filter(Boolean).length;
  const workoutProgressPct = Math.round((completedCount / totalExercisesCount) * 100);

  const handleFinishWorkout = () => {
    const volumeKg = activePlan.exercises.reduce((acc, ex) => acc + (ex.weightKg * ex.defaultSets * 10), 0);

    saveGymWorkout({
      workoutSplit: activePlan.title,
      durationMinutes: activePlan.durationMinutes,
      completed: true,
      notes: `${completedCount}/${activePlan.exercises.length} Exercises Completed | ${volumeKg}kg Volume`,
    });

    setShowSummaryModal(true);
  };

  const handleCloseSummary = () => {
    setShowSummaryModal(false);
    handleResetChecklist();
  };

  return (
    <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-black text-white tracking-tight flex items-center gap-2.5">
            <Dumbbell className="w-7 h-7 text-[#22C55E]" />
            <span>Gym & Fitness OS</span>
          </h1>
          <p className="text-xs text-slate-300 font-bold mt-1">
            7-Day Split Plan • Active Day: <span className="text-[#22C55E] font-black">{activePlan.day} ({activePlan.title})</span>
          </p>
        </div>

        {/* Streaks & Body Weight Widget */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 px-4 py-2 bg-[#181C25] border-2 border-black rounded-[14px] shadow-[3px_3px_0px_#000] text-amber-400 font-black text-xs">
            <Flame className="w-4 h-4 fill-amber-400" />
            <span>Streak: 18 Days</span>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 bg-[#181C25] border-2 border-black rounded-[14px] shadow-[3px_3px_0px_#000] text-blue-400 font-black text-xs">
            <Scale className="w-4 h-4" />
            <span>{bodyWeight} kg</span>
          </div>
        </div>
      </div>

      {/* 1. WEEKLY WORKOUT PLANNER (Mon - Sun Carousel) */}
      <GlassCard hover={false} className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-black text-white flex items-center gap-2">
            <Calendar className="w-5 h-5 text-[#22C55E]" />
            <span>THIS WEEK'S WORKOUT PLAN</span>
          </h3>
          <span className="text-xs font-bold text-slate-300">Select day to view split</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
          {WEEKLY_PLAN.map((plan, idx) => {
            const isToday = idx === currentDayIndex;
            const isSelected = idx === selectedPlanIndex;

            return (
              <button
                key={plan.day}
                onClick={() => setSelectedPlanIndex(idx)}
                className={`p-3.5 rounded-[16px] text-left flex flex-col justify-between transition-all border-2 ${
                  isSelected
                    ? 'bg-[#7C5CFF] text-white border-black shadow-[4px_4px_0px_#000] scale-[1.02]'
                    : plan.color
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-black uppercase">{plan.day}</span>
                  {isToday && <span className="w-2.5 h-2.5 rounded-full bg-[#22C55E] border border-black animate-ping" />}
                </div>

                <div className="space-y-0.5">
                  <p className="text-xs font-black text-white truncate">{plan.title}</p>
                  <p className="text-[10px] font-mono font-bold text-slate-300 truncate">{plan.category}</p>
                </div>
              </button>
            );
          })}
        </div>
      </GlassCard>

      {/* 2. TODAY'S WORKOUT HERO & EXERCISE CHECKLIST */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left 2 Cols: Active Day Workout Checklist */}
        <GlassCard hover={false} className="lg:col-span-2 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b-2 border-black">
            <div>
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#22C55E] border-2 border-black rounded-full text-black text-xs font-black mb-2 shadow-[2px_2px_0px_#000]">
                <Zap className="w-3.5 h-3.5 fill-black" />
                <span>{activePlan.day}'s Routine • {activePlan.startTime} - {activePlan.endTime}</span>
              </div>
              <h2 className="text-2xl font-black text-white tracking-tight">{activePlan.title}</h2>
              {activePlan.cardio && (
                <p className="text-xs font-bold text-slate-300 mt-1">Cardio: {activePlan.cardio}</p>
              )}
            </div>

            <div className="flex items-center gap-3">
              {!activePlan.isRest && (
                <>
                  <button
                    onClick={handleResetChecklist}
                    className="flex items-center gap-1.5 px-3.5 py-2.5 brutal-btn bg-[#202532] text-slate-200 font-bold text-xs"
                    title="Uncheck all exercise boxes"
                  >
                    <RotateCcw className="w-3.5 h-3.5" /> Uncheck All
                  </button>
                  <button
                    onClick={handleFinishWorkout}
                    className="flex items-center gap-2 px-5 py-2.5 brutal-btn-success text-black font-black text-xs"
                  >
                    <CheckCircle2 className="w-4 h-4" /> Finish Workout
                  </button>
                </>
              )}
            </div>
          </div>

          {/* Progress Bar */}
          {!activePlan.isRest && (
            <ProgressBar value={workoutProgressPct} max={100} color="bg-[#22C55E]" label={`Workout Progress (${completedCount}/${activePlan.exercises.length} Completed)`} />
          )}

          {/* Exercise Checklist */}
          {activePlan.isRest ? (
            <div className="p-8 text-center space-y-3 bg-[#11151C] border-3 border-black rounded-[18px]">
              <span className="text-4xl">🧘‍♂️</span>
              <h3 className="text-xl font-black text-white">Active Recovery / Rest Day</h3>
              <p className="text-xs text-slate-300 max-w-md mx-auto font-bold">{activePlan.cardio}</p>
            </div>
          ) : (
            <div className="space-y-3">
              {activePlan.exercises.map((ex) => {
                const isChecked = Boolean(completedExercises[ex.id]);

                return (
                  <div
                    key={ex.id}
                    className={`flex items-center justify-between p-4 rounded-[18px] border-3 border-black transition-all ${
                      isChecked
                        ? 'bg-[#11151C] opacity-60 shadow-none'
                        : 'bg-[#202532] shadow-[4px_4px_0px_#000] hover:translate-x-1'
                    }`}
                  >
                    <div className="flex items-center gap-3.5">
                      <input
                        type="checkbox"
                        checked={isChecked}
                        onChange={() => toggleExerciseCheck(ex.id)}
                        className="w-5 h-5 rounded-md text-[#22C55E] focus:ring-[#22C55E] cursor-pointer bg-black border-2 border-black"
                      />
                      <div>
                        <h4
                          onClick={() => setActiveExerciseModal(ex)}
                          className={`text-sm font-extrabold cursor-pointer hover:underline ${
                            isChecked ? 'line-through text-slate-500' : 'text-white'
                          }`}
                        >
                          {ex.name}
                        </h4>
                        <p className="text-xs text-slate-300 font-bold mt-0.5">
                          Target: <span className="text-[#22C55E] font-black">{ex.target}</span> • {ex.defaultSets} Sets × {ex.defaultReps} reps
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <span className="text-xs font-mono font-black text-white px-3 py-1 bg-[#11151C] border border-black rounded-lg">
                        {ex.weightKg ? `${ex.weightKg} kg` : 'Bodyweight'}
                      </span>
                      <button
                        onClick={() => setActiveExerciseModal(ex)}
                        className="p-1.5 brutal-btn bg-[#181C25] text-slate-300 hover:text-white"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </GlassCard>

        {/* Right 1 Col: Rest Timer + Muscle Recovery + History */}
        <div className="space-y-6">
          {/* Rest Timer Widget */}
          <GlassCard hover={false} className="text-center space-y-4">
            <div className="flex items-center justify-between text-xs font-black uppercase tracking-wider text-[#7C5CFF]">
              <span className="flex items-center gap-1.5">
                <Clock className="w-4 h-4" /> Rest Timer
              </span>
              <span className="text-slate-300 font-extrabold">{restTimerRunning ? 'Active' : 'Paused'}</span>
            </div>

            <div className="text-4xl font-black text-white font-mono tracking-widest py-3 bg-[#11151C] border-3 border-black rounded-xl shadow-[3px_3px_0px_#000]">
              00:{String(restSeconds).padStart(2, '0')}
            </div>

            <div className="flex items-center justify-center gap-2">
              <button
                onClick={() => setRestTimerRunning((prev) => !prev)}
                className="px-4 py-2 brutal-btn-primary text-white font-black text-xs"
              >
                {restTimerRunning ? 'Pause' : 'Start'}
              </button>
              <button
                onClick={() => {
                  setRestSeconds(30);
                  setRestTimerRunning(false);
                }}
                className="px-4 py-2 brutal-btn bg-[#202532] text-slate-200 font-bold text-xs"
              >
                Restart (30s)
              </button>
            </div>
          </GlassCard>

          {/* Muscle Recovery Status */}
          <GlassCard hover={false} className="space-y-4">
            <h3 className="text-sm font-black text-white flex items-center gap-2">
              <Activity className="w-4 h-4 text-[#22C55E]" />
              <span>Muscle Recovery Status</span>
            </h3>

            <div className="space-y-3">
              <div>
                <div className="flex justify-between text-xs font-bold mb-1">
                  <span className="text-slate-300">Chest & Triceps</span>
                  <span className="text-[#22C55E] font-mono font-black">92% Recovered</span>
                </div>
                <ProgressBar value={92} max={100} color="bg-[#22C55E]" showValue={false} />
              </div>
              <div>
                <div className="flex justify-between text-xs font-bold mb-1">
                  <span className="text-slate-300">Back & Biceps</span>
                  <span className="text-[#3B82F6] font-mono font-black">63% Recovered</span>
                </div>
                <ProgressBar value={63} max={100} color="bg-[#3B82F6]" showValue={false} />
              </div>
              <div>
                <div className="flex justify-between text-xs font-bold mb-1">
                  <span className="text-slate-300">Legs & Core</span>
                  <span className="text-[#FACC15] font-mono font-black">30% Recovered</span>
                </div>
                <ProgressBar value={30} max={100} color="bg-[#FACC15]" showValue={false} />
              </div>
            </div>
          </GlassCard>

          {/* Clean History Cards */}
          <GlassCard hover={false} className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-black text-white">Workout History</h3>
              <span className="text-[10px] font-mono text-[#7C5CFF] font-black">{gymWorkouts.length} Completed</span>
            </div>

            <div className="space-y-2.5 max-h-64 overflow-y-auto pr-1">
              {gymWorkouts.map((w) => (
                <div key={w.id} className="p-3.5 brutal-card bg-[#11151C] flex items-center justify-between">
                  <div>
                    <h4 className="text-xs font-black text-white">{w.workoutSplit}</h4>
                    <p className="text-[10px] font-bold text-slate-300 mt-0.5">{w.durationMinutes} mins • {w.notes}</p>
                  </div>
                  <button
                    onClick={() => deleteGymWorkout(w.id)}
                    className="p-1.5 brutal-btn bg-[#EF4444] text-white hover:bg-red-600"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>
      </div>

      {/* EXERCISE DETAIL POPUP MODAL */}
      {activeExerciseModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs">
          <div className="brutal-modal p-6 max-w-md w-full space-y-5 bg-[#181C25] border-4 border-black text-white">
            <div className="flex items-center justify-between border-b-2 border-black pb-3">
              <div>
                <h3 className="text-lg font-black text-white">{activeExerciseModal.name}</h3>
                <span className="text-xs font-mono font-black text-[#7C5CFF]">Target: {activeExerciseModal.target}</span>
              </div>
              <button onClick={() => setActiveExerciseModal(null)} className="p-2 brutal-btn bg-[#202532] text-slate-300">
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-black text-slate-300 mb-1">Weight (kg)</label>
                  <input type="number" defaultValue={activeExerciseModal.weightKg || 75} className="w-full brutal-input font-black" />
                </div>
                <div>
                  <label className="block text-xs font-black text-slate-300 mb-1">Target Sets & Reps</label>
                  <input type="text" defaultValue={`${activeExerciseModal.defaultSets} × ${activeExerciseModal.defaultReps}`} className="w-full brutal-input font-black" />
                </div>
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-2">
              <button onClick={() => setActiveExerciseModal(null)} className="px-4 py-2 brutal-btn bg-[#202532] text-slate-300 font-black text-xs">
                Close
              </button>
              <button
                onClick={() => {
                  toggleExerciseCheck(activeExerciseModal.id);
                  setActiveExerciseModal(null);
                }}
                className="px-5 py-2 brutal-btn-success text-black font-black text-xs"
              >
                Mark Completed
              </button>
            </div>
          </div>
        </div>
      )}

      {/* FINISH WORKOUT SUMMARY POPUP */}
      {showSummaryModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs">
          <div className="brutal-modal p-8 max-w-md w-full text-center space-y-6 bg-[#181C25] border-4 border-black text-white">
            <div className="w-16 h-16 rounded-full bg-[#7C5CFF] border-3 border-black flex items-center justify-center text-white mx-auto text-3xl shadow-[4px_4px_0px_#000]">
              🏆
            </div>

            <div className="space-y-1">
              <h3 className="text-2xl font-black text-white">Workout Completed!</h3>
              <p className="text-xs font-bold text-slate-300">{activePlan.title} session finished</p>
            </div>

            <div className="grid grid-cols-3 gap-3 p-4 bg-[#11151C] border-3 border-black rounded-xl text-center">
              <div>
                <p className="text-[10px] font-black text-slate-400 uppercase">Exercises</p>
                <p className="text-lg font-black text-white">{completedCount}</p>
              </div>
              <div>
                <p className="text-[10px] font-black text-slate-400 uppercase">Duration</p>
                <p className="text-lg font-black text-[#7C5CFF]">{activePlan.durationMinutes}m</p>
              </div>
              <div>
                <p className="text-[10px] font-black text-slate-400 uppercase">Calories</p>
                <p className="text-lg font-black text-amber-400">{Math.round(activePlan.durationMinutes * 5.8)} kcal</p>
              </div>
            </div>

            <button
              onClick={handleCloseSummary}
              className="w-full py-3 brutal-btn-primary text-white font-black text-sm"
            >
              Back to Dashboard
            </button>
          </div>
        </div>
      )}
    </motion.div>
  );
};

export default GymTracker;
