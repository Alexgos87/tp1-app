<template>
  <div class="row">
    <div class="col-md-12">
      <h2><img src="@/assets/icons/history.svg" class="me-2" /> Journal de bord</h2>
      <div class="card mb-3" data-testid="log-card">
        <div class="card-body">
          <div
            v-if="messages.length === 0"
            data-testid="log-message"
            class="d-flex align-items-center text-muted"
          >
          </div>
          <div
            v-for="(message, index) in messages"
            :key="index"
            data-testid="log-message"
            class="d-flex align-items-center"
          >
            <i :class="message.icon"></i>
            {{ message.text }}
          </div>
        </div>
      </div>
    </div>
  </div>
</template>


<script setup lang="ts">
import type { LogMessage } from '@/game/log';

defineProps<{
  messages: LogMessage[]
}>()

</script>
