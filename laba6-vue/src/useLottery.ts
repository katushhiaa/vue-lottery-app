import {ref,computed} from 'vue';
import type {Participant} from './types/types';

export function useLottery() {
    const participants = ref<Participant[]>([]);
    const winners = ref<Participant[]>([]);

    const isNewWinnerDisabled = computed(() =>
        participants.value.length === 0 || winners.value.length >= 3
    );

    function addParticipant(p: Participant) {
        participants.value.push(p);
    }

    function pickNewWinner() {
        if (isNewWinnerDisabled.value) return;
        const available = participants.value.filter(
            (p) => !winners.value.find((w) => w.id === p.id)
        );
        if (available.length === 0) return;
        const randomIndex = Math.floor(Math.random() * available.length);
        const winner = available[randomIndex];
        winners.value.push(winner);
    }
    function removeWinner(id: string) {
        winners.value = winners.value.filter((w) => w.id !== id);
    }

    return {
        participants,
        winners,
        isNewWinnerDisabled,
        addParticipant,
        pickNewWinner,
        removeWinner,
    };
}