<template>
  <div class="row">
    <div class="col-md-12">
      <h2><img src="@/assets/icons/savings.svg" class="me-2" />Le plus riche</h2>
      <div class="card mb-3" data-testid="richest-card">
        <div class="card-body">
          <div data-testid="richest-name">{{ richest?.name }}</div>
          <div data-testid="richest-amount">{{ richest?.credits }}</div>
        </div>
      </div>
    </div>
  </div>
</template>


<script setup lang="ts">
import { jedis } from '@/data/jedis';

type Character = (typeof jedis)[number];

defineProps<{
  richest?: Character;
}>()

</script>
