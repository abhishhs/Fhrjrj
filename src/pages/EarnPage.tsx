import React, { useState, useEffect } from 'react';
import { User } from '../types';
import { Play, Lock, Sparkles, CheckCircle2, Clock, ExternalLink, AlertCircle } from 'lucide-react';

interface EarnPageProps {
  user: User;
  onRefreshUser: (updatedUser: User) => void;
}

interface AdTask {
  id: string;
  taskNumber: number;
  title: string;
  reward: number;
}

const AD_TASKS: AdTask[] = [
  { id: 'task_1', taskNumber: 1, title: 'Task #1 (Video Ad)', reward: 50 },
  { id: 'task_2', taskNumber: 2, title: 'Task #2 (Ad Offer)', reward: 100 },
  { id: 'task_3', taskNumber: 3, title: 'Task #3 (Ad Watch)', reward: 150 },
  { id: 'task_4', taskNumber: 4, title: 'Task #4 (Survey Ad)', reward: 200 },
  { id: 'task_5', taskNumber: 5, title: 'Task #5 (Video Bonus)', reward: 250 },
  { id: 'task_6', taskNumber: 6, title: 'Task #6 (Sponsored)', reward: 300 },
  { id: 'task_7', taskNumber: 7, title: 'Task #7 (Super Ad)', reward: 400 },
  { id: 'task_8', taskNumber: 8, title: 'Task #8 (Mega Reward)', reward: 500 },
];

export const EarnPage: React.FC<EarnPageProps> = ({ user, onRefreshUser }) => {
  const [activeTaskId, setActiveTaskId] = useState<string | null>(null);
  const [timerSeconds, setTimerSeconds] = useState<number>(0);
  const [loadingTaskId, setLoadingTaskId] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState<{ type: 'success' | 'error' | 'info'; text: string } | null>(null);

  // Sync remaining ad watch timer if adStartTimestamp is active
  useEffect(() => {
    if (user.adStartTimestamp) {
      const elapsed = Math.floor((Date.now() - user.adStartTimestamp) / 1000);
      if (elapsed < 60) {
        setTimerSeconds(60 - elapsed);
      }
    }
  }, [user.adStartTimestamp]);

  // Countdown timer handler
  useEffect(() => {
    let interval: any = null;
    if (timerSeconds > 0) {
      interval = setInterval(() => {
        setTimerSeconds((prev) => {
          if (prev <= 1) {
            clearInterval(interval);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [timerSeconds]);

  const handleStartAd = async (task: AdTask) => {
    if (timerSeconds > 0 || loadingTaskId) return;

    setLoadingTaskId(task.id);
    setStatusMessage({ type: 'info', text: 'Opening ad sponsor link & starting 60s timer...' });

    // Open ad sponsor link in new tab
    window.open('https://abhishek-smart-ai.ai.studio', '_blank');

    try {
      const res = await fetch('/api/tasks/start-ad', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ taskId: task.id }),
      });

      const data = await res.json();
      if (data.success && data.user) {
        onRefreshUser(data.user);
        setActiveTaskId(task.id);
        setTimerSeconds(60);
      } else {
        setStatusMessage({ type: 'error', text: data.message || 'Failed to start ad timer' });
      }
    } catch {
      setStatusMessage({ type: 'error', text: 'Connection error while starting ad.' });
    } finally {
      setLoadingTaskId(null);
    }
  };

  const handleClaimAdReward = async (task: AdTask) => {
    if (loadingTaskId) return;

    setLoadingTaskId(task.id);
    try {
      const res = await fetch('/api/tasks/watch-ad', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          taskId: task.id,
          rewardAmount: task.reward,
          taskNumber: task.taskNumber,
        }),
      });

      const data = await res.json();
      if (data.success && data.user) {
        onRefreshUser(data.user);
        setActiveTaskId(null);
        setTimerSeconds(0);
        setStatusMessage({
          type: 'success',
          text: `🎉 Congratulations! ₹${task.reward} added & next task unlocked!`,
        });
      } else {
        setStatusMessage({
          type: 'error',
          text: data.message || 'Watch timer verification failed.',
        });
      }
    } catch {
      setStatusMessage({ type: 'error', text: 'Server error while claiming task.' });
    } finally {
      setLoadingTaskId(null);
    }
  };

  const tasksUnlocked = user.tasksUnlocked || 1;
  const claimedAds = user.claimedAds || [];

  return (
    <div className="space-y-5 pb-24">
      {/* Header Banner */}
      <div className="bg-[#1e1e2d] border border-white/10 rounded-2xl p-4 shadow-xl">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-extrabold text-white flex items-center gap-2">
              <Sparkles className="text-amber-400" size={20} />
              <span>Ad Tasks ({claimedAds.length}/8 Completed)</span>
            </h2>
            <p className="text-xs text-gray-400 mt-0.5">
              Watch ads for 60 seconds sequentially to unlock higher rewards!
            </p>
          </div>
          <div className="bg-[#5856d6]/20 border border-[#5856d6]/40 px-3 py-1.5 rounded-xl text-xs font-bold text-[#74a0f6]">
            Balance: ₹{user.balance.toLocaleString('en-IN')}
          </div>
        </div>

        {/* Status Message */}
        {statusMessage && (
          <div
            className={`mt-3 p-3 rounded-xl border text-xs font-bold flex items-center gap-2 animate-in fade-in ${
              statusMessage.type === 'success'
                ? 'bg-emerald-500/20 border-emerald-500/30 text-emerald-300'
                : statusMessage.type === 'error'
                ? 'bg-red-500/20 border-red-500/30 text-red-300'
                : 'bg-blue-500/20 border-blue-500/30 text-blue-300'
            }`}
          >
            {statusMessage.type === 'success' ? (
              <CheckCircle2 size={16} className="shrink-0 text-emerald-400" />
            ) : statusMessage.type === 'error' ? (
              <AlertCircle size={16} className="shrink-0 text-red-400" />
            ) : (
              <Clock size={16} className="shrink-0 text-blue-400 animate-spin" />
            )}
            <span>{statusMessage.text}</span>
          </div>
        )}
      </div>

      {/* 2 columns, 4 rows Grid */}
      <div className="grid grid-cols-2 gap-3.5">
        {AD_TASKS.map((task) => {
          const isClaimed = claimedAds.includes(task.id);
          const isUnlocked = task.taskNumber <= tasksUnlocked;
          const isActive = activeTaskId === task.id || (user.adStartTimestamp && isUnlocked && !isClaimed);

          if (isClaimed) {
            return (
              <div
                key={task.id}
                className="bg-[#1e1e2d]/80 border border-emerald-500/30 rounded-2xl p-4 flex flex-col justify-between min-h-[140px] shadow-lg relative overflow-hidden"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-extrabold uppercase bg-emerald-500/20 text-emerald-400 px-2.5 py-0.5 rounded-full border border-emerald-500/30">
                    Completed
                  </span>
                  <div className="w-8 h-8 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
                    <CheckCircle2 size={18} />
                  </div>
                </div>

                <div className="mt-3">
                  <h3 className="font-extrabold text-xs text-gray-300">{task.title}</h3>
                  <p className="text-xs text-emerald-400 font-bold mt-0.5">+₹{task.reward} Earned</p>
                </div>

                <button
                  disabled
                  className="mt-3 w-full py-2 bg-emerald-500/10 text-emerald-400 font-bold text-xs rounded-xl border border-emerald-500/20 flex items-center justify-center gap-1 cursor-default"
                >
                  <CheckCircle2 size={14} />
                  <span>Claimed</span>
                </button>
              </div>
            );
          }

          if (isUnlocked) {
            return (
              <div
                key={task.id}
                className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#2a295c] via-[#1e1e2d] to-[#161622] p-4 text-white shadow-xl border border-[#5856d6]/50 flex flex-col justify-between min-h-[140px]"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-extrabold uppercase bg-[#5856d6] text-white px-2 py-0.5 rounded-full shadow-md">
                    Unlocked #{task.taskNumber}
                  </span>
                  <div className="w-8 h-8 rounded-full bg-[#5856d6]/30 border border-[#5856d6]/50 flex items-center justify-center text-[#74a0f6]">
                    <Play size={16} className="translate-x-0.5 fill-current" />
                  </div>
                </div>

                <div className="mt-3">
                  <h3 className="font-extrabold text-xs text-white">{task.title}</h3>
                  <p className="text-xs text-[#5ac8fa] font-bold mt-0.5">Reward: ₹{task.reward}</p>
                </div>

                {timerSeconds > 0 && isActive ? (
                  <button
                    disabled
                    className="mt-3 w-full py-2 bg-amber-500/20 text-amber-300 border border-amber-500/40 font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 animate-pulse cursor-not-allowed"
                  >
                    <Clock size={14} className="animate-spin" />
                    <span>Watch... ({timerSeconds}s)</span>
                  </button>
                ) : timerSeconds === 0 && isActive ? (
                  <button
                    onClick={() => handleClaimAdReward(task)}
                    disabled={loadingTaskId === task.id}
                    className="mt-3 w-full py-2 bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-extrabold text-xs rounded-xl shadow-lg hover:brightness-110 active:scale-95 transition-all flex items-center justify-center gap-1.5"
                  >
                    {loadingTaskId === task.id ? (
                      <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    ) : (
                      <>
                        <CheckCircle2 size={14} />
                        <span>Claim +₹{task.reward}</span>
                      </>
                    )}
                  </button>
                ) : (
                  <button
                    onClick={() => handleStartAd(task)}
                    disabled={loadingTaskId === task.id}
                    className="mt-3 w-full py-2 bg-gradient-to-r from-[#5856d6] to-[#5ac8fa] text-white font-extrabold text-xs rounded-xl shadow-lg hover:opacity-90 active:scale-95 transition-all flex items-center justify-center gap-1.5"
                  >
                    {loadingTaskId === task.id ? (
                      <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    ) : (
                      <>
                        <span>Watch (60s)</span>
                        <ExternalLink size={12} />
                      </>
                    )}
                  </button>
                )}
              </div>
            );
          }

          return (
            <div
              key={task.id}
              className="bg-[#1e1e2d]/40 border border-white/5 rounded-2xl p-4 flex flex-col justify-between min-h-[140px] opacity-60 relative overflow-hidden"
            >
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold text-gray-500 bg-white/5 px-2 py-0.5 rounded-full">
                  Locked #{task.taskNumber}
                </span>
                <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-gray-500">
                  <Lock size={16} />
                </div>
              </div>

              <div className="mt-3">
                <h3 className="font-bold text-xs text-gray-400">{task.title}</h3>
                <p className="text-xs text-gray-500 font-bold mt-0.5">Reward: ₹{task.reward}</p>
              </div>

              <div className="mt-3 py-1.5 rounded-xl bg-white/5 text-gray-500 text-[11px] font-bold text-center border border-white/5">
                Complete Task #{task.taskNumber - 1} First
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
