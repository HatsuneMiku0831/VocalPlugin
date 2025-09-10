<script setup lang="ts">
import { RouterView } from 'vue-router'
import TopMenu from "@/components/TopMenu.vue";

</script>

<template>
  <header>
    <div class="wrapper">
      <TopMenu />
    </div>
  </header>
    <transition name="v" mode="out-in">
        <keep-alive>
      <RouterView />
            </keep-alive>
    </transition>
</template>

<style scoped>
.v-enter-active, .v-leave-active {
  transition: opacity 1s ease;
}

.v-enter-from, .v-leave-to {
  opacity: 0;
}

.v-enter-to, .v-leave-from {
  visibility: visible;
  opacity: 1;
}
</style>
