<template>
  <div class="container">
    <div class="row">
      <div class="col-md-10">
        <!-- Actions -->
        <ActionToolBar
          :playerShip="playerShip"
          :missionStarted="missionStarted"
          :playerCredits="player?.credits"
          @startMission="onStartMission"
          @fight="onFight"
          @endMission="onEndMission"
          @activateThrusters="onActivateThrusters"
          @repair="onRepair"
        />

        <!-- Joueur and Ennemi -->
        <div class="row">
          <!-- Joueur  -->
          <EntityCard entity="Jedi" :character="player" :ship="playerShip" />
          <!-- Ennemi -->
          <EntityCard entity="Sith" :character="enemy"  :ship="enemyShip"  />
        </div>

        <!-- Journal de bord -->
        <LogBook :messages="logBookMessage"/>

        <!-- Le plus Riche -->
        <RichestEntityCard :richest="currentRichest"/>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import ActionToolBar from '@/components/ActionToolBar.vue';
import EntityCard from '@/components/EntityCard.vue';
import LogBook from '@/components/LogBook.vue';
import RichestEntityCard from '@/components/RichestEntityCard.vue';
import { jedis } from '@/data/jedis';
import { starships } from '@/data/starships';
import { resolveCombat, isEnemyDefeated, collectCredits, gainExperience, isPlayerDefeated, didEnemyFlee, isPlayerOutOfEnergy, applyThrusters, applyRepair } from '@/game/combat';
import { getRandom, isNewRichest } from '@/game/helpers';
import { siths } from '@/data/siths';
import type { LogMessage }  from '@/game/log';
import { createVictoryLog, createDefeatDestroyedLog, createDefeatEnergyLog, createFleeLog, createReturnToBaseLog } from '@/game/log';

type Character = (typeof jedis)[number];
type Ship = (typeof starships)[number];

const player = ref<Character | undefined>(undefined);
const playerShip = ref<Ship | undefined>(undefined);
const enemy = ref<Character | undefined>(undefined);
const enemyShip = ref<Ship | undefined>(undefined);

const logBookMessage = ref<LogMessage[]>([]);
const missionStarted = ref(false);

const currentRichest = ref<Character | undefined>(undefined);

function onStartMission(_player: Character, _playerShip: Ship, _enemy: Character, _enemyShip: Ship) {
  player.value = _player;
  playerShip.value = _playerShip;
  enemy.value = _enemy;
  enemyShip.value = _enemyShip;
  missionStarted.value = true;
}

function onFight() {
  if (!player.value || !playerShip.value ||
      !enemy.value  || !enemyShip.value) return;

  const { playerShip : updatedPlayerShip, enemyShip : updatedEnemyShip } = resolveCombat(
    { character: player.value,  ship: playerShip.value },
    { character: enemy.value,   ship: enemyShip.value  },
  );

  playerShip.value = updatedPlayerShip;
  enemyShip.value  = updatedEnemyShip;

  if (isPlayerDefeated(updatedPlayerShip)) {
  logBookMessage.value.push(createDefeatDestroyedLog(
    player.value.name,
    enemy.value.name,
  ));
  missionStarted.value = false;
  }

  else if (isPlayerOutOfEnergy(updatedPlayerShip)) {
  logBookMessage.value.push(createDefeatEnergyLog(player.value.name));
  missionStarted.value = false;
  }

  else if (didEnemyFlee(updatedEnemyShip)) {
  logBookMessage.value.push(createFleeLog(enemy.value.name));

  enemy.value     = { ...getRandom(siths) };
  enemyShip.value = { ...getRandom(starships) };
  }


  if (isEnemyDefeated(updatedEnemyShip)) {
    const defeatedEnemy = enemy.value;

    player.value = {
      ...player.value,
      credits: collectCredits(player.value.credits, defeatedEnemy.credits),
      piloting: gainExperience(player.value.piloting),
    };

    logBookMessage.value.push(createVictoryLog(
      player.value.name,
      defeatedEnemy.name,
      defeatedEnemy.credits,
    ))

    enemy.value = { ...getRandom(siths) };
    enemyShip.value = { ...getRandom(starships) };
  }
}

function onEndMission() {
  missionStarted.value = false;
  if (player.value) {
    logBookMessage.value.push(createReturnToBaseLog(
      player.value.name,
      player.value.credits,
    ));
  }

  if (player.value && isNewRichest(player.value.credits, currentRichest.value ?? null)) {
    currentRichest.value = { ...player.value };
  }
}

function onActivateThrusters() {
  if (!player.value || !playerShip.value) return;

  playerShip.value = applyThrusters(playerShip.value);
  enemy.value      = { ...getRandom(siths) };
  enemyShip.value  = { ...getRandom(starships) };
}

function onRepair() {
  if (!player.value || !playerShip.value) return;

  const { ship, credits } = applyRepair(
    playerShip.value,
    player.value.credits,
  );

  playerShip.value  = ship;
  player.value      = { ...player.value, credits };
}
</script>
