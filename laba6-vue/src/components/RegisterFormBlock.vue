<script setup lang="ts">
import { computed, reactive } from 'vue';

const emit = defineEmits<{ (e: 'save', p: Participant): void }>();

const form = reactive({
    fullName: '',
    email: '',
    phone: '',
    birthDate: '',
});

const touched = reactive({
    fullName: false,
    email: false,
    phone: false,
    birthDate: false,
})

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phoneRe = /^\+?[0-9\s\-()]{9,15}$/;

const emailValid = computed(() => emailRe.test(form.email));
const phoneValid = computed(() => phoneRe.test(form.phone));
const birthDateValid = computed(() => {
    if (!form.birthDate) return false;
    return new Date(form.birthDate) <= new Date();
});

const formValid = computed(() =>
    Boolean(form.fullName && emailValid.value && phoneValid.value && birthDateValid.value)
);

function onSubmit() {
    touched.fullName = true;
    touched.email = true;
    touched.phone = true;
    touched.birthDate = true;

    if (!formValid.value) return;

    emit('save', { id: crypto.randomUUID(), ...form });
    resetForm();
}

function resetForm() {
    form.fullName = '';
    form.email = '';
    form.phone = '';
    form.birthDate = '';
    touched.fullName = false;
    touched.email = false;
    touched.phone = false;
    touched.birthDate = false;
}

</script>

<template>
<div class="card mb-4 shadow-sm">
    <div class="card-body">
        <h5 class="fw-bold text-uppercase">Register Form</h5>
        <p class="text-muted small mb-4">Please fill in all the fields</p>
        <form class="vstack gap-3" @submit.prevent="onSubmit">
            <div>
                <label class="form-label fw-semibold">Name</label>
                <input
                v-model.trim="form.fullName"
                type="text"
                class="form-control"
                placeholder="Enter user name"
                required
                />
                <small v-if="touched.fullName && !form.fullName" class="text-danger">
                    Name is required
                </small>
            </div>
            <div>
                <label class="form-label fw-semibold">Date of Birth</label>
                <input
                    v-model="form.birthDate"
                    type="date"
                    class="form-control"
                    required
                    @blur="touched.birthDate = true"
                />
                <small v-if="touched.birthDate && !birthDateValid" class="text-danger">
                    Date must not be in the future
                </small>
            </div>
            <div>
                <label class="form-label fw-semibold">Email</label>
                <input
                    v-model.trim="form.email"
                    type="email"
                    class="form-control"
                    placeholder="Enter email"
                    required
                    @blur="touched.email = true"
                />
                <small v-if="touched.email && !emailValid" class="text-danger">
                    Invalid email format
                </small>
            </div>
            <div>
                <label class="form-label fw-semibold">Phone number</label>
                <input
                    v-model.trim="form.phone"
                    type="tel"
                    class="form-control"
                    placeholder="Enter Phone number"
                    required
                    @blur="touched.phone = true"
                />
                <small v-if="touched.phone && !phoneValid" class="text-danger">
                    Invalid phone number
                </small>
            </div>
            <div class="text-end">
                <button class="btn btn-info text-white px-4" type="submit" :disabled="!formValid">
                    Save
                </button>
            </div>
        </form>
    </div>
</div>
</template>

<style scoped>

</style>