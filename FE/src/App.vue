<script setup>
import { ref } from 'vue';
import LoginForm from './components/LoginForm.vue';

// Ha már volt mentett belépés a böngészőben, betöltjük, különben null (nincs belépve)
function loadSavedUser() {
  try {
    const savedUser = localStorage.getItem('authUser');
    return savedUser ? JSON.parse(savedUser) : null;
  } catch {
    localStorage.removeItem('authUser');
    return null;
  }
}

const currentUser = ref(loadSavedUser());

// Sikeres belépéskor eltároljuk a felhasználó adatait és a tokent
function handleLoginSuccess(userData) {
  currentUser.value = userData;
  localStorage.setItem('authUser', JSON.stringify(userData));
}

// Kijelentkezéskor töröljük a mentett állapotot
function handleLogout() {
  currentUser.value = null;
  localStorage.removeItem('authUser');
}

// Jogosultság olvasható megjelenítése
function formatRole(user) {
  return user.isAdmin || user.role === 'admin' ? 'Adminisztrátor' : 'Felhasználó';
}
</script>

<template>
  <main class="container">
    <!-- Ha még nincs belépve, a belépési űrlap jelenik meg -->
    <LoginForm v-if="!currentUser" @login-success="handleLoginSuccess" />

    <!-- Belépés után a felhasználó neve és jogosultsága látható -->
    <section v-else>
      <h1>Sikeres belépés!</h1>

      <div class="info-box">
        <p><strong>Név:</strong> {{ currentUser.fullName || currentUser.username || currentUser.email }}</p>
        <p><strong>Jogosultság:</strong> {{ formatRole(currentUser) }}</p>
      </div>

      <button type="button" @click="handleLogout">Kijelentkezés</button>
    </section>
  </main>
</template>
