'use client';

import React, { useEffect, useState } from 'react';
import { FiBarChart2, FiCheckCircle } from 'react-icons/fi';

interface PollOption {
  id: string;
  text: string;
  votes: number;
}

export default function OpinionPoll() {
  const [hasVoted, setHasVoted] = useState(false);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [isAnimating, setIsAnimating] = useState(false);

  const initialOptions: PollOption[] = [
    { id: 'opt-1', text: 'Yes, ISRO will achieve this! 🚀', votes: 684 },
    { id: 'opt-2', text: 'Unlikely, but possible.', votes: 242 },
    { id: 'opt-3', text: 'No, it will take longer.', votes: 154 },
  ];

  const [options, setOptions] = useState<PollOption[]>(initialOptions);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const savedVote = localStorage.getItem('diarch-poll-vote');
      if (savedVote) {
        setHasVoted(true);
        setSelectedOption(savedVote);
      }
    }
  }, []);

  const handleVote = (optionId: string) => {
    setSelectedOption(optionId);
    setHasVoted(true);
    setIsAnimating(true);
    localStorage.setItem('diarch-poll-vote', optionId);

    // Update count in state (simulated)
    setOptions(prevOptions =>
      prevOptions.map(opt =>
        opt.id === optionId ? { ...opt, votes: opt.votes + 1 } : opt
      )
    );

    setTimeout(() => setIsAnimating(false), 800);
  };

  const totalVotes = options.reduce((sum, opt) => sum + opt.votes, 0);

  return (
    <div className="bg-white dark:bg-[var(--color-surface-raised)] rounded-lg border border-[var(--color-border)] overflow-hidden shadow-sm transition-all duration-300">
      {/* Header */}
      <div className="px-4 py-3 bg-[var(--color-brand-crimson)] flex items-center gap-2">
        <FiBarChart2 className="w-4 h-4 text-white" />
        <h3 className="text-sm font-bold text-white tracking-wider uppercase">
          Reader Opinion Poll
        </h3>
      </div>

      <div className="p-4 space-y-4">
        <div>
          <span className="inline-block text-[10px] font-bold text-[var(--color-brand-crimson)] dark:text-[var(--color-brand-gold)] uppercase tracking-wider mb-1">
            Space & Tech
          </span>
          <h4 className="text-sm sm:text-base font-bold text-[var(--color-text-primary)] leading-snug">
            Do you believe India&apos;s Gaganyaan program will successfully land a human on the Moon by 2030?
          </h4>
        </div>

        {!hasVoted ? (
          <div className="space-y-2">
            {options.map((option) => (
              <button
                key={option.id}
                onClick={() => handleVote(option.id)}
                className="w-full text-left px-3.5 py-2.5 rounded-lg border border-[var(--color-border)] hover:border-[var(--color-brand-crimson)] hover:bg-[var(--color-brand-crimson)]/5 dark:hover:bg-white/5 transition-all text-xs font-semibold text-[var(--color-text-secondary)] hover:text-[var(--color-brand-crimson)] dark:hover:text-white flex items-center justify-between group"
              >
                <span>{option.text}</span>
                <span className="opacity-0 group-hover:opacity-100 transition-opacity text-[10px] uppercase font-bold text-[var(--color-brand-crimson)] dark:text-[var(--color-brand-gold)]">
                  Vote &rarr;
                </span>
              </button>
            ))}
          </div>
        ) : (
          <div className="space-y-3">
            {options.map((option) => {
              const percentage = Math.round((option.votes / totalVotes) * 100);
              const isSelected = option.id === selectedOption;

              return (
                <div key={option.id} className="space-y-1">
                  <div className="flex justify-between text-xs font-bold">
                    <span className={`flex items-center gap-1.5 ${isSelected ? 'text-[var(--color-brand-crimson)] dark:text-[var(--color-brand-gold)]' : 'text-[var(--color-text-primary)]'}`}>
                      {isSelected && <FiCheckCircle className="w-3.5 h-3.5 text-emerald-500 shrink-0" />}
                      {option.text}
                    </span>
                    <span className={isSelected ? 'text-[var(--color-brand-crimson)] dark:text-[var(--color-brand-gold)]' : 'text-[var(--color-text-secondary)]'}>
                      {percentage}%
                    </span>
                  </div>
                  {/* Progress bar container */}
                  <div className="h-2 w-full bg-[var(--color-surface-alt)] dark:bg-white/5 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-1000 ease-out ${
                        isSelected 
                          ? 'bg-gradient-to-r from-[var(--color-brand-crimson)] to-[var(--color-brand-gold)]' 
                          : 'bg-slate-400 dark:bg-slate-600'
                      }`}
                      style={{ width: isAnimating ? '0%' : `${percentage}%` }}
                    />
                  </div>
                </div>
              );
            })}
            <div className="pt-2 border-t border-[var(--color-border)] flex items-center justify-between text-[10px] text-[var(--color-text-tertiary)] font-semibold">
              <span>Total Votes: {totalVotes}</span>
              <span className="text-emerald-500 font-bold flex items-center gap-0.5">
                ✓ Thank you for voting!
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
