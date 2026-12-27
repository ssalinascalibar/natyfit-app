import type { Athlete } from '../athletes/models/athlete';
import type { TrainingPlan, TrainingPlanStatus } from './models/training-plan';

export const statusLabels: Record<TrainingPlanStatus, string> = {
  draft: 'Borrador',
  active: 'Activa',
  paused: 'Pausada',
  completed: 'Completada',
};

interface StatusAction {
  label: string;
  nextStatus: TrainingPlanStatus;
}

export const statusActions: Record<TrainingPlanStatus, StatusAction[]> = {
  draft: [{ label: 'Activar', nextStatus: 'active' }],
  active: [
    { label: 'Pausar', nextStatus: 'paused' },
    { label: 'Completar', nextStatus: 'completed' },
  ],
  paused: [{ label: 'Reanudar', nextStatus: 'active' }],
  completed: [],
};

export const getStatusChangeError = (
  plans: TrainingPlan[],
  athletes: Athlete[],
  planId: string,
  nextStatus: TrainingPlanStatus,
): string | null => {
  const plan = plans.find(plan => plan.id === planId);
  if (!plan) return 'No se encontró la planificación.';

  if (!statusActions[plan.status].some(action => action.nextStatus === nextStatus)) {
    return 'El estado actual de la planificación no permite esta acción.';
  }

  if (nextStatus !== 'active') return null;

  if (!athletes.some(athlete => athlete.id === plan.athleteId)) {
    return 'No se encontró al deportista asociado a esta planificación.';
  }

  const activePlan = plans.find(other => (
    other.id !== plan.id && other.athleteId === plan.athleteId && other.status === 'active'
  ));
  if (activePlan) {
    return `El deportista ya tiene activa «${activePlan.name}». Primero debes pausarla o completarla.`;
  }

  if (plan.days.length === 0) return 'La planificación necesita al menos un día de entrenamiento.';

  const emptyDayIndex = plan.days.findIndex(day => !day.blocks.some(block => block.exercises.length > 0));
  if (emptyDayIndex !== -1) {
    return `El día ${emptyDayIndex + 1} necesita al menos un ejercicio en alguno de sus bloques.`;
  }

  return null;
};

export const changeTrainingPlanStatus = (
  plans: TrainingPlan[],
  athletes: Athlete[],
  planId: string,
  nextStatus: TrainingPlanStatus,
  updatedAt: string,
): TrainingPlan[] => {
  if (getStatusChangeError(plans, athletes, planId, nextStatus)) return plans;

  return plans.map(plan => (
    plan.id === planId ? { ...plan, status: nextStatus, updatedAt } : plan
  ));
};
