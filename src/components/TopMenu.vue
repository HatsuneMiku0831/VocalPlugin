<template>
  <el-menu
    :default-active="activeIndex"
    class="el-menu"
    mode="horizontal"
    :ellipsis="false"
    @select="handleSelect"
  >
    <el-menu-item index="0" @click="RouteToInfo">
      <span>VoiceImpression</span>
    </el-menu-item>
    <div class="flex-grow" />
    <el-menu-item index="1" @click="RouteToSinger">
          <el-icon><User /></el-icon>
        <span>歌手</span>
    </el-menu-item>
    <el-menu-item index="2" @click="RouteToSong">
          <el-icon><VideoPlay /></el-icon>
        <span>楽曲</span></el-menu-item>
<!--    <el-menu-item index="3">-->
<!--          <el-icon><setting /></el-icon>-->
<!--        <span>検索</span>-->
<!--    </el-menu-item>-->
  </el-menu>
</template>

<script lang="ts" setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import {
  VideoPlay,
  User,
} from '@element-plus/icons-vue'
const router = useRouter()
const activeIndex = ref('0')
const handleSelect = (key: string, keyPath: string[]) => {
  console.log(key, keyPath)
}

const RouteToInfo = () => {
    router.push('/index.html')
};

const RouteToSinger = () => {
    router.push('/Singer')
};

const RouteToSong = () => {
    router.push('/Song')
}

</script>

<style scoped>
.flex-grow {
  flex-grow: 1;
}
.el-menu{
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  z-index: 1000; /* 调整层级，确保菜单在最上层 */
}
</style>