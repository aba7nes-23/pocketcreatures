import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Haptics from 'expo-haptics';
import React, {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';

const SAVE_KEY = 'pocket-creatures-save-v1';
const EVOLUTION_THRESHOLDS = [0, 60, 170];

export interface PetSave {
  name: string;
  stage: number;
  hunger: number;
  energy: number;
  bond: number;
  power: number;
  xp: number;
  wins: number;
  battles: number;
  bits: number;
  lastSavedAt: number;
  journal: string[];
}

interface PetContextValue {
  pet: PetSave;
  ready: boolean;
  saveError: string | null;
  battleResult: string | null;
  feed: () => string;
  train: () => string;
  rest: () => string;
  battle: () => string;
  clearBattleResult: () => void;
}

const INITIAL_PET: PetSave = {
  name: 'Nim',
  stage: 0,
  hunger: 82,
  energy: 88,
  bond: 56,
  power: 12,
  xp: 0,
  wins: 0,
  battles: 0,
  bits: 34,
  lastSavedAt: Date.now(),
  journal: ['A small signal answered your call. Nim is ready to meet you.'],
};

const PetContext = createContext<PetContextValue | null>(null);

function clamp(value: number, min = 0, max = 100) {
  return Math.max(min, Math.min(max, value));
}

function isPetSave(value: unknown): value is PetSave {
  if (!value || typeof value !== 'object') return false;
  const candidate = value as Partial<PetSave>;
  return (
    typeof candidate.name === 'string' &&
    typeof candidate.stage === 'number' &&
    typeof candidate.hunger === 'number' &&
    typeof candidate.energy === 'number' &&
    typeof candidate.bond === 'number' &&
    typeof candidate.power === 'number' &&
    typeof candidate.xp === 'number' &&
    typeof candidate.wins === 'number' &&
    typeof candidate.battles === 'number' &&
    typeof candidate.bits === 'number' &&
    typeof candidate.lastSavedAt === 'number' &&
    Array.isArray(candidate.journal) &&
    candidate.journal.every((entry) => typeof entry === 'string')
  );
}

function withEvolution(next: PetSave, previousStage: number): PetSave {
  const stage = EVOLUTION_THRESHOLDS.reduce(
    (highest, threshold, index) =>
      next.xp >= threshold ? index : highest,
    0,
  );
  if (stage <= previousStage) return { ...next, stage: previousStage };

  const formNames = ['Nim', 'Voltling', 'Riftwing'];
  const formName = formNames[stage] ?? 'Nim';
  return {
    ...next,
    stage,
    name: formName,
    journal: [
      `${formName} evolved. A new form has appeared in the field guide.`,
      ...next.journal,
    ].slice(0, 8),
  };
}

function addJournal(pet: PetSave, entry: string) {
  return [entry, ...pet.journal].slice(0, 8);
}

export function PetProvider({ children }: { children: ReactNode }) {
  const [pet, setPet] = useState<PetSave>(INITIAL_PET);
  const [ready, setReady] = useState<boolean>(false);
  const [saveError, setSaveError] = useState<string | null>(null);
  const [battleResult, setBattleResult] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;
    async function loadPet() {
      try {
        const raw = await AsyncStorage.getItem(SAVE_KEY);
        if (!mounted) return;
        if (raw) {
          const parsed: unknown = JSON.parse(raw);
          if (isPetSave(parsed)) {
            const hoursAway = Math.max(
              0,
              Math.floor((Date.now() - parsed.lastSavedAt) / 3_600_000),
            );
            const gentleOfflineLimit = Math.min(hoursAway, 10);
            setPet({
              ...parsed,
              stage: clamp(parsed.stage, 0, 2),
              hunger: clamp(parsed.hunger - gentleOfflineLimit * 2),
              energy: clamp(parsed.energy - gentleOfflineLimit),
              bond: clamp(parsed.bond),
              journal: parsed.journal.slice(0, 8),
              lastSavedAt: Date.now(),
            });
          } else {
            setSaveError('This save could not be read. A fresh creature is ready.');
          }
        }
      } catch {
        if (mounted) {
          setSaveError('Saved progress could not be loaded. This session can still be played.');
        }
      } finally {
        if (mounted) setReady(true);
      }
    }
    void loadPet();
    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    if (!ready) return;
    AsyncStorage.setItem(SAVE_KEY, JSON.stringify(pet)).then(
      () => setSaveError(null),
      () => setSaveError('Progress is not saving on this device right now.'),
    );
  }, [pet, ready]);

  const feed = useCallback(() => {
    if (pet.bits < 5) {
      return 'You need 5 Bits for a meal. Win a match to earn more.';
    }
    if (pet.hunger >= 98) {
      return 'Nim is already full.';
    }
    setPet((previous) => {
      const next = {
        ...previous,
        hunger: clamp(previous.hunger + 24),
        energy: clamp(previous.energy - 3),
        bond: clamp(previous.bond + 3),
        bits: previous.bits - 5,
        lastSavedAt: Date.now(),
      };
      next.journal = addJournal(next, 'Shared a meal together.');
      return next;
    });
    void Haptics.selectionAsync();
    return 'Nim enjoyed the meal.';
  }, [pet.bits, pet.hunger]);

  const train = useCallback(() => {
    if (pet.energy < 18) {
      return 'Nim needs more energy. Let them rest first.';
    }
    setPet((previous) => {
      const next = {
        ...previous,
        energy: clamp(previous.energy - 18),
        hunger: clamp(previous.hunger - 8),
        bond: clamp(previous.bond + 5),
        power: previous.power + 4,
        xp: previous.xp + 14,
        lastSavedAt: Date.now(),
      };
      next.journal = addJournal(next, 'Finished a training session.');
      const evolved = withEvolution(next, previous.stage);
      return evolved;
    });
    void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    return 'Training complete. Power and bond increased.';
  }, [pet.energy]);

  const rest = useCallback(() => {
    setPet((previous) => {
      const next = {
        ...previous,
        energy: clamp(previous.energy + 28),
        hunger: clamp(previous.hunger - 2),
        bond: clamp(previous.bond + 2),
        lastSavedAt: Date.now(),
      };
      next.journal = addJournal(next, 'Took a quiet rest together.');
      return next;
    });
    void Haptics.selectionAsync();
    return 'Nim feels rested and ready.';
  }, []);

  const battle = useCallback(() => {
    if (pet.energy < 22) {
      const result = 'Nim needs at least 22 energy to enter the arena.';
      setBattleResult(result);
      return result;
    }
    const opponentNames = ['Glitchling', 'Emberbud', 'Staticub'];
    const opponent = opponentNames[pet.wins % opponentNames.length] ?? 'Glitchling';
    const threat = 18 + Math.min(pet.wins, 5) * 3;
    const score = pet.power + Math.floor(Math.random() * 9) + 5;
    const won = score >= threat;
    const result = won
      ? `Victory over ${opponent}. Nim earned 22 XP and 14 Bits.`
      : `${opponent} held the field. Nim still earned 8 XP and 4 Bits.`;
    setPet((previous) => {
      const next: PetSave = {
        ...previous,
        energy: clamp(previous.energy - 22),
        hunger: clamp(previous.hunger - 7),
        bond: clamp(previous.bond + (won ? 4 : 1)),
        power: previous.power + (won ? 2 : 0),
        xp: previous.xp + (won ? 22 : 8),
        wins: previous.wins + (won ? 1 : 0),
        battles: previous.battles + 1,
        bits: previous.bits + (won ? 14 : 4),
        lastSavedAt: Date.now(),
        journal: addJournal(previous, won ? `Won a match against ${opponent}.` : `Battled ${opponent} in the arena.`),
      };
      return withEvolution(next, previous.stage);
    });
    setBattleResult(result);
    void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    return result;
  }, [pet.energy, pet.wins, pet.power]);

  const clearBattleResult = useCallback(() => setBattleResult(null), []);

  const value = useMemo(
    () => ({
      pet,
      ready,
      saveError,
      battleResult,
      feed,
      train,
      rest,
      battle,
      clearBattleResult,
    }),
    [pet, ready, saveError, battleResult, feed, train, rest, battle, clearBattleResult],
  );

  return <PetContext.Provider value={value}>{children}</PetContext.Provider>;
}

export function usePet() {
  const context = useContext(PetContext);
  if (!context) throw new Error('usePet must be used within PetProvider');
  return context;
}

export function getNextEvolution(xp: number) {
  return EVOLUTION_THRESHOLDS.find((threshold) => threshold > xp) ?? null;
}
