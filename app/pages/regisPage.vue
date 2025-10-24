<template>
  <div class="min-h-screen flex items-center justify-center bg-gray-100">
    <div class="flex w-full max-w-4xl">
      <div class="hidden lg:block w-1/2 bg-cover bg-center" style="background-image: url('https://via.placeholder.com/600x800')">
        <!-- Placeholder image, replace with your chair image URL -->
      </div>
      <div class="w-full lg:w-1/2 p-8 bg-white">
        <h2 class="text-2xl font-bold mb-6">Register</h2>
        <p class="text-gray-500 mb-6">Already have an account? <a href="/login" class="text-green-500 underline">Sign In</a></p>

        <form @submit.prevent="submitRegister" class="space-y-4">
          <div>
            <label for="name" class="block text-sm font-medium text-gray-700">Full Name</label>
            <input v-model="name" id="name" type="text" class="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500" />
          </div>
          <div>
            <label for="email" class="block text-sm font-medium text-gray-700">Email Address</label>
            <input v-model="email" id="email" type="email" class="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500" />
          </div>
          <div>
            <label for="password" class="block text-sm font-medium text-gray-700">Password</label>
            <input v-model="password" id="password" type="password" class="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500" />
          </div>
          <div>
            <label for="confirmPassword" class="block text-sm font-medium text-gray-700">Confirm Password</label>
            <input v-model="confirmPassword" id="confirmPassword" type="password" class="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500" />
          </div>

          <div v-if="error" class="text-red-500 text-sm">{{ error }}</div>
          <div v-if="success" class="text-green-600 text-sm">{{ success }}</div>

          <button :disabled="loading" type="submit" class="w-full bg-black text-white py-2 px-4 rounded-md hover:bg-gray-800 disabled:opacity-50">
            <span v-if="loading">Registering...</span>
            <span v-else>Register</span>
          </button>
        </form>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      name: '',
      email: '',
      password: '',
      confirmPassword: '',
      loading: false,
      error: '',
      success: ''
    }
  },
  methods: {
    async submitRegister() {
      this.error = '';
      this.success = '';

      if (!this.email || !this.password) {
        this.error = 'Please fill in email and password';
        return;
      }
      if (this.password.length < 6) {
        this.error = 'Password must be at least 6 characters';
        return;
      }
      if (this.password !== this.confirmPassword) {
        this.error = 'Passwords do not match';
        return;
      }

      this.loading = true;
      try {
        const baseUrl = (import.meta?.env?.VITE_API_URL) || 'http://localhost:3000';
        // If backend mounts at /auth, change to `${baseUrl}/auth/register`
        const url = `${baseUrl}/register`;

        const res = await fetch(url, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({ email: this.email, password: this.password, name: this.name })
        });

        const data = await res.json();

        if (!res.ok) {
          this.error = data?.error || 'Registration failed';
          return;
        }

        this.success = 'Registration successful. You can now sign in.';
        // Optionally redirect to login page
        setTimeout(() => {
          if (this.$router) {
            this.$router.push('/login');
          } else {
            window.location.href = '/login';
          }
        }, 1000);
      } catch (err) {
        console.error(err);
        this.error = 'Network or server error';
      } finally {
        this.loading = false;
      }
    }
  }
}
</script>

<style scoped>
/* Add any custom styles here if needed */
</style>