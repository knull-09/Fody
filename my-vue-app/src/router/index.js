import { createRouter, createWebHistory } from 'vue-router';
import Login from '../components/Login.vue'; // Import the Login component
import Register from '../components/Register.vue'; // Import the Register component
import FoodOrdering from '../components/FoodOrdering.vue'; // ← idagdag mo ito

// Define the routes
const routes = [
  {
    path: '/login',   // Path for Login page
    name: 'login',
    component: Login, // Component to render
  },
  {
    path: '/register', // Path for Register page
    name: 'register',
    component: Register, // Component to render
  },
    {
    path: '/foodordering', // Path for Register page
    name: 'foodordering',
    component: FoodOrdering, // Component to render
  },
];

const router = createRouter({
  history: createWebHistory(), // Use HTML5 history mode
  routes,                      // The routes defined above
});

export default router;
