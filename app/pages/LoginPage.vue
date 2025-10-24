<template>
  <div class="min-h-screen flex items-center justify-center bg-gray-100 ">
    <div class="flex w-full max-w-4xl">
      <div class="hidden lg:block w-1/2 bg-cover bg-center" style="background-image: url('https://via.placeholder.com/600x800')">
        <img src="https://www.pngmart.com/files/21/Accent-Chair-PNG-HD-Isolated.png" alt="">
      </div>
      <div class="w-full lg:w-1/2 p-8 bg-white">
        <h2 class="text-2xl font-bold mb-6">Sign In</h2>

        <form @submit.prevent="submitLogin" class="space-y-4">
          <div>
            <label for="username" class="block text-sm font-medium text-gray-700">Your username or email address</label>
            <input v-model="username" id="username" type="text" class="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500" />
          </div>
          <div>
            <label for="password" class="block text-sm font-medium text-gray-700">Password</label>
            <input v-model="password" id="password" type="password" class="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500" />
          </div>
          <div class="flex items-center justify-between">
            <div class="flex items-center">
              <input v-model="rememberMe" id="remember" type="checkbox" class="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded" />
              <label for="remember" class="ml-2 block text-sm text-gray-900">Remember me</label>
            </div>
            <a href="#" class="text-sm text-indigo-600 hover:text-indigo-500">Forgot password?</a>
          </div>

          <div v-if="error" class="text-red-500 text-sm">{{ error }}</div>
          <button :disabled="loading" type="submit" class="w-full bg-black text-white py-2 px-4 rounded-md hover:bg-gray-800 disabled:opacity-50">
            <span v-if="loading">Signing in...</span>
            <span v-else>Sign In</span>
          </button>
        </form>

        <p class="text-green-500 mb-6 mt-4">Don't have an account yet? <a href="/register" class="underline">Sign Up</a></p>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      username: '',
      password: '',
      rememberMe: false,
      loading: false,
      error: ''
    }
  },
  methods: {
    async submitLogin() {
      this.error = '';
      if (!this.username || !this.password) {
        this.error = 'Please fill in email and password';
        return;
      }

      this.loading = true;
      try {
        // BASE URL: use Vite env VITE_API_URL or fallback
        const baseUrl = (import.meta?.env?.VITE_API_URL) || 'http://localhost:3000';
        // If your backend mounts auth router at /auth, change path accordingly:
        // const url = `${baseUrl}/auth/login`;
        const url = `${baseUrl}/login`;

        const res = await fetch(url, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({ email: this.username, password: this.password })
        });

        const data = await res.json();

        if (!res.ok) {
          this.error = data?.error || 'Login failed';
          this.loading = false;
          return;
        }

        // Success: store token
        const token = data.token;
        if (this.rememberMe) {
          localStorage.setItem('jwt', token);
        } else {
          sessionStorage.setItem('jwt', token);
        }

        // Redirect: if using vue-router use this.$router.push(...)
        // Otherwise, change location:
        // this.$router?.push('/') || window.location.href = '/';
        if (this.$router) {
          this.$router.push('/');
        } else {
          window.location.href = '/';
        }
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