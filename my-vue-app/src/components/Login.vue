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
      <h2 class="text-2xl font-bold text-center text-gray-800 mb-2">Welcome Back</h2>
      <p class="text-center text-gray-500 mb-6">Login to your account</p>

      <!-- Form -->
      <form @submit.prevent="handleLogin" class="space-y-5">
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
            placeholder="Enter your password"
            class="mt-1 block w-full px-4 py-2 border rounded-xl shadow-sm focus:ring-2 focus:ring-orange-400 focus:outline-none focus:border-orange-400"
            required
          />
        </div>

        <!-- Remember + Forgot -->
        <div class="flex items-center justify-between text-sm">
          <label class="flex items-center">
            <input v-model="form.remember" type="checkbox" class="mr-2 rounded text-orange-500 focus:ring-orange-400" />
            Remember me
          </label>
          <a href="#" class="text-orange-500 hover:underline">Forgot password?</a>
        </div>

        <!-- Button -->
        <button
          type="submit"
          class="w-full py-3 bg-orange-500 text-white rounded-xl font-semibold shadow-md hover:bg-orange-600 transition transform hover:scale-[1.02] active:scale-95"
        >
          Sign In
        </button>
      </form>

      <!-- Register -->
   <p class="text-center text-sm text-gray-500 mt-6">
  Don’t have an account?
  <router-link to="/register" class="text-orange-500 hover:underline font-medium">Sign up</router-link>
</p>

    </div>
  </div>
</template>

<script setup>
import { reactive } from 'vue'

const form = reactive({
  email: '',
  password: '',
  remember: false
})

const handleLogin = () => {
  // Example login logic
  if (!form.email || !form.password) {
    alert('Please fill out both fields.')
    return
  }
  
  // Handle login (this can be replaced with actual logic)
  alert(`Welcome back, ${form.email}!`)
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
  animation: fadeInUp 0.6s ease-out;
}
</style>
