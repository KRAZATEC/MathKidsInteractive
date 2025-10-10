import { create } from 'zustand';

export type TimeOfDay = 'morning' | 'afternoon' | 'evening';
export type Season = 'spring' | 'summer' | 'fall' | 'winter';

interface ClassroomState {
  timeOfDay: TimeOfDay;
  season: Season;
  
  setTimeOfDay: (time: TimeOfDay) => void;
  setSeason: (season: Season) => void;
  cycleTime: () => void;
  cycleSeason: () => void;
}

export const useClassroom = create<ClassroomState>((set, get) => ({
  timeOfDay: 'morning',
  season: 'spring',

  setTimeOfDay: (time: TimeOfDay) => set({ timeOfDay: time }),
  
  setSeason: (season: Season) => set({ season }),
  
  cycleTime: () => {
    const { timeOfDay } = get();
    const times: TimeOfDay[] = ['morning', 'afternoon', 'evening'];
    const currentIndex = times.indexOf(timeOfDay);
    const nextIndex = (currentIndex + 1) % times.length;
    set({ timeOfDay: times[nextIndex] });
  },
  
  cycleSeason: () => {
    const { season } = get();
    const seasons: Season[] = ['spring', 'summer', 'fall', 'winter'];
    const currentIndex = seasons.indexOf(season);
    const nextIndex = (currentIndex + 1) % seasons.length;
    set({ season: seasons[nextIndex] });
  }
}));
