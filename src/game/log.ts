import { buildDefeatDestroyedMessage, buildDefeatEnergyMessage, buildVictoryMessage, buildReturnToBaseMessage } from '@/game/combat';

export type LogMessage = {
  icon: string;
  text: string;
};

export function createVictoryLog(playerName: string, enemyName: string, credits: number): LogMessage {
  return {
    icon: 'bi bi-trophy text-success me-2',
    text: buildVictoryMessage(playerName, enemyName, credits),
  };
}

export function createDefeatDestroyedLog(playerName: string, enemyName: string): LogMessage {
  return {
    icon: 'bi bi-x-circle text-danger me-2',
    text: buildDefeatDestroyedMessage(playerName, enemyName),
  };
}

export function createDefeatEnergyLog(playerName: string): LogMessage {
  return {
    icon: 'bi bi-x-circle text-danger me-2',
    text: buildDefeatEnergyMessage(playerName),
  };
}

export function createFleeLog(enemyName: string): LogMessage {
  return {
    icon: 'bi bi-box-arrow-right text-warning me-2',
    text: `Fuite - ${enemyName} a pris la fuite`,
  };
}

export function createReturnToBaseLog(playerName: string, credits: number): LogMessage {
  return {
    icon: 'bi bi-house-door-fill text-info me-2',
    text: buildReturnToBaseMessage(playerName, credits),
  };
}
