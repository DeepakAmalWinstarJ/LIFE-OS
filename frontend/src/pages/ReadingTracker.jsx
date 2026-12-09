import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { BookMarked, Plus, BookOpen, CheckCircle2 } from 'lucide-react';
import GlassCard from '../components/common/GlassCard';
import ProgressBar from '../components/common/ProgressBar';
import { useAppData } from '../context/AppDataContext';

export const ReadingTracker = () => {
  const { readingLogs, saveReadingLog, selectedDate } = useAppData();

  const [bookTitle, setBookTitle] = useState('Atomic Habits');
  const [author, setAuthor] = useState('James Clear');
  const [pagesRead, setPagesRead] = useState(25);
  const [currentPage, setCurrentPage] = useState(145);
  const [totalPages, setTotalPages] = useState(320);

  const handleQuickAdd = (pages) => {
    saveReadingLog({
      bookTitle,
      author,
      pagesRead: pages,
      currentPage: currentPage + pages,
      totalPages,
    });
    setCurrentPage((prev) => prev + pages);
  };

  const handleCustomSubmit = (e) => {
    e.preventDefault();
    saveReadingLog({
      bookTitle,
      author,
      pagesRead: Number(pagesRead),
      currentPage: Number(currentPage),
      totalPages: Number(totalPages),
    });
  };

  const progressPct = Math.round((currentPage / totalPages) * 100);

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-8"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-black text-white tracking-tight flex items-center gap-2.5">
            <BookMarked className="w-7 h-7 text-[#FACC15]" />
            <span>Reading Tracker</span>
          </h1>
          <p className="text-xs text-slate-300 font-bold mt-1">
            Track daily reading goal (30 pages/day) & book reading progress.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Active Book Card */}
        <GlassCard hover={false} className="space-y-5">
          <div className="flex items-center gap-4">
            <div className="w-16 h-20 bg-[#11151C] border-2 border-black rounded-lg flex items-center justify-center text-[#FACC15] font-black text-center p-2 text-xs shadow-[3px_3px_0px_#000]">
              {bookTitle}
            </div>
            <div>
              <h3 className="text-lg font-black text-white">{bookTitle}</h3>
              <p className="text-xs text-slate-300 font-bold">by {author}</p>
              <p className="text-xs font-mono text-[#FACC15] mt-1 font-black">
                Page {currentPage} of {totalPages} ({progressPct}%)
              </p>
            </div>
          </div>

          <ProgressBar value={currentPage} max={totalPages} color="bg-[#FACC15]" />

          {/* Quick Add Buttons */}
          <div className="space-y-2 pt-2">
            <label className="block text-xs font-black text-slate-300">Quick Log Pages Read</label>
            <div className="grid grid-cols-3 gap-2">
              <button
                onClick={() => handleQuickAdd(10)}
                className="py-2.5 brutal-btn bg-[#202532] text-[#FACC15] font-black text-xs hover:bg-[#252C3D]"
              >
                +10 Pages
              </button>
              <button
                onClick={() => handleQuickAdd(25)}
                className="py-2.5 brutal-btn bg-[#202532] text-[#FACC15] font-black text-xs hover:bg-[#252C3D]"
              >
                +25 Pages
              </button>
              <button
                onClick={() => handleQuickAdd(50)}
                className="py-2.5 brutal-btn bg-[#202532] text-[#FACC15] font-black text-xs hover:bg-[#252C3D]"
              >
                +50 Pages
              </button>
            </div>
          </div>
        </GlassCard>

        {/* Custom Edit / History */}
        <GlassCard hover={false} className="lg:col-span-2 space-y-5">
          <h3 className="text-lg font-black text-white">Log Custom Reading Session</h3>

          <form onSubmit={handleCustomSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-black text-slate-300 mb-1">Book Title</label>
              <input
                type="text"
                value={bookTitle}
                onChange={(e) => setBookTitle(e.target.value)}
                className="w-full brutal-input font-bold"
              />
            </div>

            <div>
              <label className="block text-xs font-black text-slate-300 mb-1">Author</label>
              <input
                type="text"
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                className="w-full brutal-input font-bold"
              />
            </div>

            <div>
              <label className="block text-xs font-black text-slate-300 mb-1">Pages Read Today</label>
              <input
                type="number"
                value={pagesRead}
                onChange={(e) => setPagesRead(e.target.value)}
                className="w-full brutal-input font-bold"
              />
            </div>

            <div>
              <label className="block text-xs font-black text-slate-300 mb-1">Current Page Number</label>
              <input
                type="number"
                value={currentPage}
                onChange={(e) => setCurrentPage(e.target.value)}
                className="w-full brutal-input font-bold"
              />
            </div>

            <div className="sm:col-span-2 flex justify-end">
              <button
                type="submit"
                className="px-6 py-3 brutal-btn-primary text-white font-black text-sm"
              >
                Save Reading Log
              </button>
            </div>
          </form>
        </GlassCard>
      </div>
    </motion.div>
  );
};

export default ReadingTracker;
