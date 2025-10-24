<template>
  <div class="min-h-screen flex items-center justify-center bg-gray-100">
    <div class="flex w-full max-w-4xl">
      <div class="hidden lg:block w-1/2 bg-cover bg-center" style="background-image: url('https://via.placeholder.com/600x800')">
        <!-- Placeholder image, replace with your chair image URL -->
      </div>
      <div class="w-full lg:w-1/2 p-8 bg-white">
        <h2 class="text-2xl font-bold mb-6">Register</h2>
        <p class="text-gray-500 mb-6">Already have an account? <a href="#" class="text-green-500 underline">Sign In</a></p>
        <form @submit.prevent class="space-y-4">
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
          <button type="submit" class="w-full bg-black text-white py-2 px-4 rounded-md hover:bg-gray-800">Register</button>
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
      confirmPassword: ''
    }
  }
}
</script>

