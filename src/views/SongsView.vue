<template>
  <div class="container">
      <SideMenu  @SelectedSideMenu="handleSelectedSideMenu"/>
      <ShowDataSongs ref="ShowDataSongsRef"/>
  </div>
</template>

<script setup>
import {ref} from 'vue';
import SideMenu from "@/components/SideMenu.vue";
import ShowDataSongs from "@/components/ShowDataSongs.vue";
const name = "SongsView";
const ShowDataSongsRef = ref();

const handleSelectedSideMenu = (key) => {
    if (ShowDataSongsRef.value) {
        ShowDataSongsRef.value.handleSelectedIndex(key);
    }
};

</script>

<style scoped>



</style>