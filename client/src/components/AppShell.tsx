import { motion } from 'framer-motion';
import { ReactNode } from 'react';
import Navbar from './Navbar';
import Sidebar from './Sidebar';

const AppShell = ({ children }: { children: ReactNode }) => {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white">
      <Navbar />
      <div className="mx-auto flex min-h-[calc(100vh-72px)] max-w-[1600px] gap-6 px-4 py-6 xl:px-10">
        <aside className="hidden w-[280px] shrink-0 xl:block">
          <Sidebar />
        </aside>
        <motion.main
          className="flex-1 rounded-[32px] border border-white/10 bg-[#111111]/95 p-5 shadow-[0_20px_120px_rgba(0,0,0,0.35)]"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
        >
          {children}
        </motion.main>
      </div>
    </div>
  );
};

export default AppShell;
