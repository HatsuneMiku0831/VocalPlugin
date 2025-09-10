<template>
    <div class="container">

        <SideMenu class="el-menu-vertical" @SelectedSideMenu="handleSelectedSideMenu"/>
        <show-data ref="ShowDataRef" />
    </div>
</template>

<script setup>
import {ref, onMounted} from 'vue';
import SideMenu from "@/components/SideMenu.vue";
import ShowData from "@/components/ShowData.vue";

const name = 'MainView';
const components = {ShowData, SideMenu};
const ShowDataRef = ref();
const handleSelectedSideMenu = (key) => {
    if (ShowDataRef.value) {
        ShowDataRef.value.handleSelectedIndex(key);
    }
};


</script>

<style scoped>

</style>