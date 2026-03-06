<template>
  <div class="col-md-6">
    <h2>
      <img :src="`/src/assets/icons/${entity}.svg`" class="me-2" />{{ entity }}
    </h2>
    <div class="card mb-3">
      <div class="card-body">

        <h3 class="card-title">{{ character?.name }}</h3>

        <div class="mb-3">

          <div class="d-flex align-items-center">
            <img src="@/assets/icons/self_improvement.svg" class="me-2" />
            <div class="progress flex-grow-1">
              <div
                class="progress-bar bg-success"
                role="progressbar"
                :style="{ width: (character?.piloting ?? 0) + '%' }"
                :aria-valuenow="character?.piloting ?? 0"
                aria-valuemin="0"
                aria-valuemax="100"
              ></div>
            </div>
          </div>

          <div class="d-flex align-items-center mt-1">
            <img src="@/assets/icons/savings.svg" class="me-2" />
            <span class="me-2">{{ character?.credits ?? 0 }} CG</span>
          </div>
        </div>

        <h3 class="card-title">{{ ship?.name }}</h3>

        <div class="d-flex align-items-center mb-3">
          <img src="@/assets/icons/rocket.svg" class="me-2" />
          <div class="progress flex-grow-1">
            <div
              class="progress-bar bg-warning"
              role="progressbar"
              :style="{ width: (ship?.rocket ?? 0) + '%' }"
              :aria-valuenow="ship?.rocket ?? 0"
              aria-valuemin="0"
              aria-valuemax="100"
            ></div>
          </div>
        </div>

        <div class="d-flex align-items-center mb-3">
          <img src="@/assets/icons/battery_charging_full.svg" class="me-2" />
          <div class="progress flex-grow-1">
            <div
              class="progress-bar bg-primary"
              role="progressbar"
              :style="{ width: (ship?.battery ?? 0) + '%' }"
              :aria-valuenow="ship?.battery ?? 0"
              aria-valuemin="0"
              aria-valuemax="100"
            ></div>
          </div>
        </div>

        <div class="d-flex align-items-center">
          <img src="@/assets/icons/destruction.svg" class="me-2" />
          <div class="progress flex-grow-1">
            <div
              class="progress-bar bg-danger"
              role="progressbar"
              :style="{ width: (ship?.destruction ?? 0) + '%' }"
              :aria-valuenow="ship?.destruction ?? 0"
              aria-valuemin="0"
              aria-valuemax="100"
            ></div>
          </div>
        </div>

      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { starships } from '@/data/starships';
import { jedis } from '@/data/jedis';

type Character = (typeof jedis)[number];
type Ship = (typeof starships)[number];

defineProps<{
  entity: string;
  character?: Character;
  ship?: Ship;
}>();
</script>
