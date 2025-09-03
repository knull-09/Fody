<template>
  <div class="flex items-center justify-center min-h-screen bg-gradient-to-br from-orange-400 to-pink-500">
    <div class="bg-white shadow-2xl rounded-2xl p-8 w-full max-w-md fade-in-up relative">
      <!-- Logo -->
      <div class="flex justify-center mb-6 mt-6">
        <div class="bg-orange-500 text-white w-16 h-16 flex items-center justify-center rounded-full text-3xl font-bold shadow-lg">
          🍔
        </div>
      </div>

      <!-- Title -->
      <h2 class="text-2xl font-bold text-center text-gray-800 mb-2">Create Account</h2>
      <p class="text-center text-gray-500 mb-6">Join us and enjoy your meals 🍽️</p>

      <!-- Form -->
      <form @submit.prevent="handleRegister" class="space-y-5">
        <!-- Name -->
        <div>
          <label for="name" class="block text-sm font-medium text-gray-700">Full Name</label>
          <input
            v-model="form.name"
            type="text"
            id="name"
            placeholder="Enter your name"
            class="mt-1 block w-full px-4 py-2 border rounded-xl shadow-sm focus:ring-2 focus:ring-orange-400 focus:outline-none focus:border-orange-400"
            required
          />
        </div>

        <!-- Email -->
        <div>
          <label for="email" class="block text-sm font-medium text-gray-700">Email</label>
          <input
            v-model="form.email"
            type="email"
            id="email"
            placeholder="Enter your email"
            class="mt-1 block w-full px-4 py-2 border rounded-xl shadow-sm focus:ring-2 focus:ring-orange-400 focus:outline-none focus:border-orange-400"
            required
          />
        </div>

        <!-- Password -->
        <div>
          <label for="password" class="block text-sm font-medium text-gray-700">Password</label>
          <input
            v-model="form.password"
            type="password"
            id="password"
            placeholder="Create a password"
            class="mt-1 block w-full px-4 py-2 border rounded-xl shadow-sm focus:ring-2 focus:ring-orange-400 focus:outline-none focus:border-orange-400"
            required
          />
        </div>

        <!-- Confirm Password -->
        <div>
          <label for="confirm" class="block text-sm font-medium text-gray-700">Confirm Password</label>
          <input
            v-model="form.confirm"
            type="password"
            id="confirm"
            placeholder="Confirm your password"
            class="mt-1 block w-full px-4 py-2 border rounded-xl shadow-sm focus:ring-2 focus:ring-orange-400 focus:outline-none focus:border-orange-400"
            required
          />
        </div>

        <!-- Button -->
      <router-link
      to="/register"
      class="w-full py-3 bg-orange-500 text-white rounded-xl font-semibold shadow-md hover:bg-orange-600 transition transform hover:scale-[1.02] active:scale-95"
    >
    Sign Up
</router-link>

      </form>

      <!-- Already have account -->
    <p class="text-center text-sm text-gray-500 mt-6">
  Already have an account?
  <router-link to="/login" class="text-orange-500 hover:underline font-medium">Sign in</router-link>
</p>

    </div>
  </div>
</template>

<script setup>
import { reactive } from 'vue'

const form = reactive({
  name: '',
  email: '',
  password: '',
  confirm: ''
})

const handleRegister = () => {
  if (form.password !== form.confirm) {
    alert('Passwords do not match!')
    return
  }
  alert(`Welcome, ${form.name}! Your account has been created.`)
}
</script>

<style scoped>
@keyframes fadeInUp {
  0% {
    opacity: 0;
    transform: translateY(20px);
  }
  100% {
    opacity: 1;
    transform: translateY(0);
  }
}
.fade-in-up {
  animation: fadeInUp 0.7s ease-out;
}
</style>
