<template>
  <h2><img src="@/assets/icons/actions.svg" class="me-2" /> Actions</h2>
  <div
    data-testid="actions-toolbar"
    class="btn-toolbar mb-3"
    role="toolbar"
    aria-label="Toolbar with button groups"
  >
    <div class="btn-group me-2" role="group" aria-label="First group">
      <button
        type="button"
        data-testid="btn-start-mission"
        :disabled="missionStarted"
        @click="startMission"
      >
        <img src="@/assets/icons/rocket_launch.svg" class="me-2" />
        <span>Partir en mission</span>
      </button>
      <button
        type="button"
        data-testid="btn-end-mission"
        :disabled="!missionStarted"
        @click="endMission"
      >
        <img src="@/assets/icons/public.svg" />
        <span>Terminer la mission</span>
      </button>
      <button
        type="button"
        data-testid="btn-repair"
        :disabled="!missionStarted || !repairEnabled"
        @click="emit('repair')"
      >
        <img src="@/assets/icons/build.svg" />
        <span>Réparer le vaisseau</span>
      </button>
      <button
        type="button"
        data-testid="btn-activate-thrusters"
        :disabled="!missionStarted || !thrustersEnabled"
        @click="emit('activateThrusters')"
      >
        <img src="@/assets/icons/electric_bolt.svg" />
        <span>Activer les propulseurs</span>
      </button>
      <button
        type="button"
        data-testid="btn-fight"
        :disabled="!missionStarted || !fightEnabled"
        @click="emit('fight')"
      >
        <img src="@/assets/icons/destruction.svg" />
        <span>Combattre</span>
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { getRandom } from '@/game/helpers';
import { jedis } from '@/data/jedis';
import { siths } from '@/data/siths';
import { starships } from '@/data/starships';
import { canFight, canActivateThrusters, canRepair }   from '@/game/combat';

type Character = (typeof jedis)[number];
type Ship = (typeof starships)[number];

const props = defineProps<{
  playerShip?: Ship;
  missionStarted: boolean;
  playerCredits?: number;
}>();

const emit = defineEmits<{
  startMission: [player: Character, playerShip: Ship, enemy: Character, enemyShip: Ship];
  endMission: [];
  fight: [];
  repair: [];
  activateThrusters: [];
}>();

const fightEnabled = computed(() =>
  props.playerShip ? canFight(props.playerShip) : false
);

const thrustersEnabled = computed(() =>
  props.playerShip ? canActivateThrusters(props.playerShip) : false
);

const repairEnabled = computed(() =>
  props.playerShip ? canRepair(props.playerShip, props.playerCredits ?? 0) : false
);

function startMission() {
  const player = getRandom(jedis);
  const enemy = getRandom(siths);
  const playerShip = getRandom(starships);
  const enemyShip = getRandom(starships);
  emit('startMission', player, playerShip, enemy, enemyShip);
}

function endMission() {
  emit('endMission');
}
</script>
