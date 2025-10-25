<script setup lang="ts">
import type { Participant } from '../types/types.ts';
defineProps<{ participants: Participant[] }>();
</script>

<template>
<div class="card shadow-sm">
    <div class="table-responsive">
        <table class="table mb-0 align-middle">
            <thead class="table-light">
            <tr>
                <th scope="col">#</th>
                <th scope="col">Name</th>
                <th scope="col">Date of Birth</th>
                <th scope="col">Email</th>
                <th scope="col">Phone number</th>
            </tr>
            </thead>
            <tbody>
            <tr v-for="(p,i) in participants" :key = "p.id">
                <td>{{ i + 1 }}</td>
                <td>{{ p.fullName }}</td>
                <td>{{ p.birthDate }}</td>
                <td>{{ p.email }}</td>
                <td>{{ p.phone }}</td>
            </tr>
            <tr v-if="participants.length === 0">
                <td colspan="5" class="text-center text-muted py-2">
                    No participants yet
                </td>
            </tr>
            </tbody>
        </table>
    </div>
</div>
</template>

<style scoped>

</style>