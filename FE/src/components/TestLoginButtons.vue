<script setup>
// Szülő komponensnek (LoginForm.vue) küldött esemény a tesztadatok kitöltéséhez
const emit = defineEmits(['fill-credentials']);

function fillAdmin() {
  emit('fill-credentials', {
    identifier: 'admin1',
    password: 'password123',
  });
}

function fillUser() {
  emit('fill-credentials', {
    identifier: 'daniel.toth@example.com',
    password: 'password123',
  });
}
</script>

<template>
  <div class="test-buttons">
    <button type="button" class="test-btn" @click="fillAdmin">
      Admin teszt
    </button>
    <button type="button" class="test-btn" @click="fillUser">
      User teszt
    </button>
  </div>
</template>
