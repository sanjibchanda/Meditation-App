import React from 'react';

const ProgressBar = ({ currentStep, totalSteps = 9 }) => {
  // We start step counters at the profiles setup phase (which is step 4 in the app flow, but step 1 of setup)
  // Let's draw horizontal segment bars
  const progressPercent = Math.min(Math.max((currentStep / totalSteps) * 100, 0), 100);

  return (
    <div className="w-full flex flex-col gap-2.5 px-1 py-2 select-none">
      <div className="flex justify-between items-center text-[10px] uppercase font-bold tracking-widest text-brand-text-secondary">
        <span>Setup Progress</span>
        <span className="text-brand-accent">{currentStep} of {totalSteps}</span>
      </div>
      <div className="w-full h-1.5 bg-[#121c34]/80 rounded-full overflow-hidden border border-white/5 relative">
        <div
          className="h-full bg-gradient-to-r from-indigo-500 to-violet-500 rounded-full transition-all duration-300 ease-out shadow-[0_0_8px_#7c5cfc]"
          style={{ width: `${progressPercent}%` }}
        />
      </div>
    </div>
  );
};

export default ProgressBar;
