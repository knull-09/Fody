<template>
  <div class="flex h-screen bg-gray-50">
    <!-- Sidebar -->
    <aside class="w-20 bg-white shadow-lg flex flex-col items-center py-6 space-y-6">
      <div class="text-2xl font-bold text-orange-500">🍴</div>
      <nav class="flex flex-col space-y-6 text-xl">
        <button v-for="icon in icons" :key="icon"
          class="text-gray-500 hover:text-orange-500 transition transform hover:scale-125">
          {{ icon }}
        </button>
      </nav>
    </aside>

    <!-- Main Content -->
    <main class="flex-1 p-8 overflow-y-auto">
      <!-- Header -->
      <header class="flex justify-between items-center mb-8">
        <div>
          <h1 class="text-2xl font-bold text-gray-800">Welcome, Foodie 👋</h1>
          <p class="text-gray-500 text-sm">Order your favorite food easily</p>
        </div>
        <input type="text" placeholder="Search product..."
          class="px-4 py-2 rounded-lg border shadow-sm focus:ring-2 focus:ring-orange-400 transition w-72" />
      </header>

      <!-- Categories -->
      <div class="flex space-x-4 mb-8">
        <span v-for="(cat, i) in categories" :key="i"
          :class="['px-4 py-2 rounded-full cursor-pointer text-sm font-medium transition',
            activeCategory === cat ? 'bg-orange-500 text-white shadow-md' : 'bg-white border hover:bg-orange-100']"
          @click="activeCategory = cat">
          {{ cat }}
        </span>
      </div>

      <!-- Product Grid -->
      <section class="grid grid-cols-3 gap-6">
        <div v-for="(product, i) in products" :key="i"
          class="bg-white rounded-2xl shadow-md hover:shadow-xl transition transform hover:scale-105 p-4 flex flex-col">
          <img :src="product.image" class="rounded-xl h-40 object-cover mb-4" />
          <h3 class="font-semibold text-gray-800 mb-1">{{ product.name }}</h3>
          <p class="text-sm text-gray-500 mb-2">{{ product.desc }}</p>
          <div class="flex justify-between items-center mt-auto">
            <span class="text-orange-600 font-bold">${{ product.price }}</span>
            <button @click="addToCart(product)"
              class="bg-orange-500 hover:bg-orange-600 text-white px-3 py-2 rounded-lg shadow-md transition">
              🛒
            </button>
          </div>
        </div>
      </section>
    </main>

    <!-- Cart -->
    <aside class="w-80 bg-white shadow-xl p-6 border-l flex flex-col animate-slide-in">
      <h2 class="text-lg font-bold mb-4">Current Order</h2>

      <div v-if="cart.length" class="space-y-4 flex-1 overflow-y-auto">
        <div v-for="(item, i) in cart" :key="i" class="flex justify-between items-center border-b pb-2">
          <div>
            <p class="font-medium text-gray-700">{{ item.name }}</p>
            <p class="text-sm text-gray-500">${{ item.price }} × {{ item.qty }}</p>
          </div>
          <div class="flex items-center space-x-2">
            <button @click="decreaseQty(i)" class="px-2 py-1 bg-gray-200 rounded hover:bg-gray-300">-</button>
            <span>{{ item.qty }}</span>
            <button @click="increaseQty(i)" class="px-2 py-1 bg-gray-200 rounded hover:bg-gray-300">+</button>
          </div>
        </div>
      </div>

      <div v-else class="text-gray-400 flex-1 flex items-center justify-center">No items yet.</div>

      <!-- Cart Summary -->
      <div class="mt-6">
        <p class="flex justify-between text-sm"><span>Subtotal</span><span>${{ subtotal.toFixed(2) }}</span></p>
        <p class="flex justify-between text-sm"><span>Discount</span><span>-${{ discount.toFixed(2) }}</span></p>
        <p class="flex justify-between text-sm"><span>Tax (12%)</span><span>${{ tax.toFixed(2) }}</span></p>
        <hr class="my-2" />
        <p class="flex justify-between text-lg font-bold text-orange-600">
          <span>Total</span><span>${{ total.toFixed(2) }}</span>
        </p>
        <button class="w-full mt-4 py-3 bg-orange-500 hover:bg-orange-600 text-white rounded-xl shadow-lg transition">
          Continue to Payment →
        </button>
      </div>
    </aside>
  </div>
</template>

<script setup>
import { ref, computed } from "vue";

const icons = ["🏠", "🛒", "📦", "❤️", "⚙️"];
const categories = ["Pizza", "Burger", "Pasta", "Drinks", "Dessert"];
const activeCategory = ref("Pizza");

// Food Products with name + picture ready
const products = [
  { name: "Pepperoni Pizza", desc: "Cheesy pizza with pepperoni slices", price: 12.99, image: "https://i.pinimg.com/736x/b3/88/aa/b388aa33ac419d865bdea7b108c7f92c.jpg" },
  { name: "Cheese Burger", desc: "Juicy beef patty with cheddar cheese", price: 8.49, image: "https://i.pinimg.com/736x/c9/c5/01/c9c5013a47c78dde12d22a8659cdb945.jpg" },
  { name: "Carbonara Pasta", desc: "Creamy white sauce pasta with bacon", price: 10.50, image: "https://i.pinimg.com/1200x/a2/26/07/a226076c1498919907ff9596acfb0874.jpg" },
  { name: "Chocolate Milkshake", desc: "Rich chocolate blended shake", price: 5.75, image: "https://i.pinimg.com/736x/0d/1c/2e/0d1c2e282918fd06536a2ba3de5584c6.jpg" },
  { name: "Strawberry Cheesecake", desc: "Sweet strawberry cream dessert", price: 6.25, image: "https://i.pinimg.com/1200x/63/ce/84/63ce84cf5b948ecf95304a25ce8b5834.jpg" },
  { name: "Margherita Pizza", desc: "Classic pizza with mozzarella & basil", price: 11.20, image: "https://i.pinimg.com/1200x/9d/2f/62/9d2f62b46c1a23bd26df0d455c3a388f.jpg" },
  { name: "Chicken Burger", desc: "Crispy chicken fillet with mayo", price: 7.80, image: "https://i.pinimg.com/736x/c9/c5/01/c9c5013a47c78dde12d22a8659cdb945.jpg" },
  { name: "Spaghetti Bolognese", desc: "Tomato meat sauce pasta", price: 9.99, image: "https://i.pinimg.com/1200x/dc/5b/cf/dc5bcfa36115660616df1ea8a7f202d2.jpg" },
  { name: "Ice Cream Sundae", desc: "Vanilla ice cream with toppings", price: 4.99, image: "https://i.pinimg.com/736x/2b/bd/8d/2bbd8ddef0efd324f26cadb9b0f4c17d.jpg" },
];

const cart = ref([]);

function addToCart(product) {
  const existing = cart.value.find((i) => i.name === product.name);
  if (existing) existing.qty++;
  else cart.value.push({ ...product, qty: 1 });
}
function increaseQty(index) {
  cart.value[index].qty++;
}
function decreaseQty(index) {
  if (cart.value[index].qty > 1) cart.value[index].qty--;
  else cart.value.splice(index, 1);
}

const subtotal = computed(() => cart.value.reduce((sum, i) => sum + i.price * i.qty, 0));
const discount = computed(() => (subtotal.value > 30 ? 5 : 0));
const tax = computed(() => subtotal.value * 0.12);
const total = computed(() => subtotal.value - discount.value + tax.value);
</script>

<style>
@keyframes slide-in {
  from {
    transform: translateX(100%);
  }
  to {
    transform: translateX(0);
  }
}
.animate-slide-in {
  animation: slide-in 0.5s ease-out forwards;
}
</style>
