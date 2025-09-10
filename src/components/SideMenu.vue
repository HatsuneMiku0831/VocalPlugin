<template>
    <h5 class="mb-2">Default colors</h5>
    <el-menu
            class="el-menu-vertical"
            @select="handleSelect"
    >
        <el-menu-item index="a" class="el-menu-item">
            <span>かっこいい</span>
        </el-menu-item>
        <el-menu-item index="h" class="el-menu-item">
            <span>可愛くて萌える</span>
        </el-menu-item>
        <el-menu-item index="m" class="el-menu-item">
            <span>綺麗</span>
        </el-menu-item>
        <el-menu-item index="e" class="el-menu-item">
            <span>優しくて落ち着く</span>
        </el-menu-item>
        <el-menu-item index="g" class="el-menu-item">
            <span>力強い</span>
        </el-menu-item>
        <el-menu-item index="i" class="el-menu-item">
            <span>明るくて元気</span>
        </el-menu-item>
        <el-menu-item index="d" class="el-menu-item">
            <span>儚くて透明感のある</span>
        </el-menu-item>
        <el-menu-item index="c" class="el-menu-item">
            <span>低い</span>
        </el-menu-item>
        <el-menu-item index="j" class="el-menu-item">
            <span>柔らかくて美しい</span>
        </el-menu-item>
        <el-menu-item index="k" class="el-menu-item">
            <span>爽やか</span>
        </el-menu-item>
        <el-menu-item index="o" class="el-menu-item">
            <span>高い</span>
        </el-menu-item>
        <el-menu-item index="n" class="el-menu-item">
            <span>繊細</span>
        </el-menu-item>
        <el-menu-item index="l" class="el-menu-item">
            <span>甘い</span>
        </el-menu-item>
        <el-menu-item index="f" class="el-menu-item">
            <span>切ない</span>
        </el-menu-item>
        <el-menu-item index="b" class="el-menu-item">
            <span>その他</span>
        </el-menu-item>
    </el-menu>
</template>

<script lang="ts" setup>
import {defineEmits } from 'vue';
const emits = defineEmits(['SelectedSideMenu'])
const handleSelect = (key: string, keyPath: string[]) => {
  emits('SelectedSideMenu', key)
}
</script>

<style scoped>
.el-menu-item{
    height: 36px;
}

.el-menu-vertical {
    width: 160px; /* 你想要的左侧菜单的宽度 */
    position: fixed;
    left: 0;
    top: 10%;
    height: 100%; /* 使左侧菜单占满整个视口高度 */
}

</style>