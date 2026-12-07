<script setup>
import { ref } from 'vue';
import TestLoginButtons from './TestLoginButtons.vue';

// Szülő komponensnek (App.vue) küldhető esemény sikeres belépéskor
const emit = defineEmits(['login-success']);

// Csak `npm run test` (`vite --mode test`) esetén true, `npm run dev` esetén false
const isTestMode = import.meta.env.MODE === 'test';

// Űrlapmezők és állapotok (reaktív változók)
const identifier = ref('');
const password = ref('');
const errorMessage = ref('');
const isLoading = ref(false);

// Tesztgombok kattintásakor kitölti a két beviteli mezőt
function fillTestCredentials(credentials) {
  identifier.value = credentials.identifier;
  password.value = credentials.password;
  errorMessage.value = '';
}

// Bejelentkezési űrlap beküldése
async function handleSubmit() {
  errorMessage.value = '';
  isLoading.value = true;

  try {
    // HTTP POST kérés küldése a backend /api/login végpontjára (Vite proxy továbbítja)
    const response = await fetch('/api/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        identifier: identifier.value,
        password: password.value,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      errorMessage.value = data.error || 'Sikertelen bejelentkezés.';
      return;
    }

    // Sikeres válasz esetén átadjuk a felhasználó adatait az App.vue-nak
    emit('login-success', data);
  } catch (error) {
    errorMessage.value = 'Nem sikerült csatlakozni a szerverhez.';
  } finally {
    isLoading.value = false;
  }
}
</script>

<template>
  <form @submit.prevent="handleSubmit">
    <h1>Bejelentkezés</h1>

    <p v-if="errorMessage" class="error">{{ errorMessage }}</p>

    <div class="field">
      <label for="identifier">Email vagy felhasználónév</label>
      <input
        id="identifier"
        v-model="identifier"
        type="text"
        placeholder="pl. admin1 vagy daniel.toth@example.com"
        required
      />
    </div>

    <div class="field">
      <label for="password">Jelszó</label>
      <input
        id="password"
        v-model="password"
        type="password"
        placeholder="Jelszó"
        required
      />
    </div>

    <button type="submit" :disabled="isLoading">
      {{ isLoading ? 'Belépés...' : 'Belépés' }}
    </button>

    <!-- A 2 kis tesztgomb csak test módban jelenik meg -->
    <TestLoginButtons v-if="isTestMode" @fill-credentials="fillTestCredentials" />
  </form>
</template>
