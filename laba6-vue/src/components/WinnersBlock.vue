<script setup lang="ts">
import type { Participant } from '../types/types.ts';

defineProps<{
    winners: Participant[];
    isNewWinnerDisabled: boolean;
    pickNewWinner: () => void;
    removeWinner: (id: string) => void;
}>();
</script>

<template>
    <div class="card mb-4 shadow-sm">
        <div class="card-body">
            <div class="d-flex justify-content-between align-items-center mb-3">
                <div class="d-flex flex-wrap gap-2">
          <span
              v-for="w in winners"
              :key="w.id"
              class="badge bg-info text-white d-flex align-items-center gap-2 px-3 py-2"
          >
            {{ w.fullName }}
            <button
                type="button"
                class="btn-close btn-close-white btn-sm ms-2"
                aria-label="Remove"
                @click="removeWinner(w.id)"
            ></button>
          </span>
                </div>
            </div>
            <input
                type="text"
                class="form-control"
                placeholder="Winners"
                disabled
            />
            <button
                class="btn btn-info text-white"
                :disabled="isNewWinnerDisabled"
                @click="pickNewWinner"
            >
                New winner
            </button>
        </div>
    </div>
</template>

<style scoped>

</style>