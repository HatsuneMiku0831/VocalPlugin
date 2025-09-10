<template>
    <div class="common-layout">
        <el-container>
            <el-header>
                <img :src="`/miku_v${miku_show}.gif`" alt="" class="img">
            </el-header>
            <el-main>
                <div class="info">
                <span><p>この度お使い頂きありがとうございます </p></span>
                <span><p>YouTubeの楽曲動画と投稿者の<span class="point">歌声の印象</span>を示すプラグインです</p></span>
                <span><p>今の段階ではJ-POPのみ取り扱っております</p></span>
                <span><p>まだテスト中だが、データや機能など続々と追加してゆきますので</p></span>
                <span><p>お楽しみに</p></span>
                </div>
            </el-main>
            <el-footer>
                <span><p>ご意見・ご感想お待ちしております</p></span>
                <div>
                    <a href="" @click="Xclick"><img src="/X.png" alt="" style="width: 12px;height: 10px;">@夜空より</a>
                </div>
            </el-footer>
        </el-container>
    </div>
</template>

<script setup>
import {ref,onBeforeMount} from "vue";
const name = 'InfoView';
const miku_show = ref()

const Xclick = () => {
    //点击下面的作者直接跳转到推特主页
  chrome.tabs.create({url: 'https://twitter.com/OwO_070831'});
};

onBeforeMount(() => {
    //控制该次访问首页展示哪只miku，目前只有两只所以就只会是1或2
    const result = Math.random();
    miku_show.value = result <= 0.5 ? 1 : 2;
})


</script>

<style scoped>
.el-container{
    display: flex;
    height: 535px;
    width: 500px;
}
.point {
  font-weight: bold;
  color: #ff0000;
}
.el-header{
    width: 535px;
    height: 200px;
    margin-top: 50px;
    display: flex;
    align-items: center;
    justify-content: center;
}

.el-main {
    width: 535px;
    height: 100px;
    display: flex;
    align-items: center;
    justify-content: center;
    text-align: center;
}

.info > *{
    padding-top: 5px;
}

.el-footer {
    width: 535px;
    height: 80px;
    display: block;
    text-align: center;
}

.img {
    height: 200px;
    width: 200px;
}


</style>