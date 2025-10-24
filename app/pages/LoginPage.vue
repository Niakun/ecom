<template>
  <div class="min-h-screen flex items-center justify-center bg-gray-100 ">
    <div class="flex w-full max-w-4xl">
      <div class="hidden lg:block w-1/2 bg-cover bg-center" style="background-image: url('https://via.placeholder.com/600x800')">
        <img src="https://www.pngmart.com/files/21/Accent-Chair-PNG-HD-Isolated.png" alt="">
    </div>
      <div class="w-full lg:w-1/2 p-8 bg-white">
        <h2 class="text-2xl font-bold mb-6">Sign In</h2>
        <form @submit.prevent class="space-y-4">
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
          <button type="submit" class="w-full bg-black text-white py-2 px-4 rounded-md hover:bg-gray-800">Sign In</button>
        </form>
                <p class="text-green-500 mb-6">Don't have an account yet? <a href="LoginPage.vue" class="">Sign Up</a></p>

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
      rememberMe: false
    }
  }
}
</script>

<style scoped>
/* Add any custom styles here if needed */
</style>