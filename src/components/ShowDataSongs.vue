<template>
    <ul v-infinite-scroll="load" class="infinite-list" style="overflow: auto" :infinite-scroll-distance="50" ref="infinityRef">
        <!--下面的这个key要用i而不是singer，用singer的话DOM重新渲染的时候进度条没有动态效果，很丑-->
        <!--这里可能要改一下，现在是一次性加载出所有数据，需要改成下拉的时候再加载-->
        <transition-group name="fade" mode="out-in">
        <li v-for="(Song, i) in SongsView" :key="i" class="infinite-list-item">
            <el-card class="show-card" shadow="hover">
                <template #header>
                    <div v-if="Song" class="card-header" :style="{ backgroundImage:`linear-gradient(${getColor(Song).color})`}">
                        <el-image style="width: 120px;"  :src="`https://i.ytimg.com/vi/${Song.videoId}/default.jpg`" :fit="'fill'"  />
                        <el-link :icon="Edit" @click="handleTitleClick(Song)" style="width: 300px;color: #000000;">
                            {{ Song.title }}
                            <el-icon class="el-icon--right">
                                <Edit-View/>
                            </el-icon>
                        </el-link>
                    </div>
                </template>
                <div v-if="Song" class="progress-box">
                    <el-row style="width: 33%">
                        <el-col style="align-items: center;">
                            <el-progress type="dashboard"
                                         :percentage="indexKey ? Object.values(renameKeys(processCurrentImpWhileIndexKeyExist(Song)[0], ImpInfo))[0] :  Object.values(renameKeys(Song.impression, ImpInfo))[0]"
                                         :color="colors" width="70" style="margin-left: 25%"/>
                            <div class="Imp" style="text-align: center;">
                                <!-- 如果是indexKey的话就调用一个Handel 顺便这里定义一个index一起传进去方便识别是哪个位置调用的handle -->
                                {{ indexKey ? Object.keys(renameKeys(processCurrentImpWhileIndexKeyExist(Song)[0], ImpInfo))[0] :  Object.keys(renameKeys(Song.impression, ImpInfo))[0] }}
                            </div>
                        </el-col>
                    </el-row>
                    <el-row style="width: 33%" v-if="Object.keys(Song.impression)[1]">
                        <el-col style="align-items: center;">
                            <el-progress type="dashboard"
                                         :percentage="indexKey ? Object.values(renameKeys(processCurrentImpWhileIndexKeyExist(Song)[1], ImpInfo))[0] :  Object.values(renameKeys(Song.impression, ImpInfo))[1]"
                                         :color="colors" width="70" style="margin-left: 25%"/>
                            <div class="Imp" style="text-align: center;">
                                {{ indexKey ? Object.keys(renameKeys(processCurrentImpWhileIndexKeyExist(Song)[1], ImpInfo))[0] :  Object.keys(renameKeys(Song.impression, ImpInfo))[1] }}
                            </div>
                        </el-col>
                    </el-row>
                    <el-row style="width: 33%" v-if="Object.keys(Song.impression)[2]">
                        <el-col style="align-items: center;">
                            <!-- 这里是取当前Singer的印象值并填入进度条 -->
                            <el-progress type="dashboard"
                                         :percentage="indexKey ? Object.values(renameKeys(processCurrentImpWhileIndexKeyExist(Song)[2], ImpInfo))[0] :  Object.values(renameKeys(Song.impression, ImpInfo))[2]"
                                         :color="colors" width="70" style="margin-left: 25%"/>
                            <!-- 这里是取当前Singer的印象名并填入进度条下方的文字中 -->
                            <div class="Imp" style="text-align: center;">
                                {{ indexKey ? Object.keys(renameKeys(processCurrentImpWhileIndexKeyExist(Song)[2], ImpInfo))[0] :  Object.keys(renameKeys(Song.impression, ImpInfo))[2] }}
                            </div>
                        </el-col>
                    </el-row>
                </div>
            </el-card>
        </li>
        <!-- 用来防止无限滚动的最后一个元素被遮挡的div -->
        <div class="extra-space"></div>
        </transition-group>
    </ul>
    <el-backtop :right="10" :bottom="10" />
</template>

<script lang="ts" setup>
import {ref, onBeforeMount } from 'vue'
import {Link as EditView} from '@element-plus/icons-vue'

const count = ref(0)
const Songs = ref([])
const SongsView = ref([])
const Videos = ref([])
const ImpInfo = ref([])
const indexKey = ref()
const infinityRef = ref()
const CurrentPage = ref(0)
const PageSize = 10

//这里用来处理SideMenu被点击后的逻辑
const handleSelectedIndex = (IndexKey) => {
    //sideMenu被点击后让无限滚动回到顶部
    // infinityRef.value.scrollTop = 0;
    scrollToTop();
    indexKey.value = IndexKey;
    //点击对应的印象后，从保存有所有singer的对象数组中筛选出仅包含indexKey印象的对象，这里的indexKey是印象代码
    SongsView.value = Songs.value.filter(Song => Song.impression && Song.impression[IndexKey] !== undefined);
    // 使用 sort 方法按照 IndexKey 的值从大到小排序
    SongsView.value.sort((a, b) => b.impression[IndexKey] - a.impression[IndexKey]);
};

//这里是已经触发了上面的handle方法，有了indexKey且SingersView内容已经发生改变，剔除了无关印象且对象顺序已经排列好
//所以这里只需要处理当前对象内的顺序即可。即把channelImp取出来然后indexKey的放到第一个，剩下的随便放
//return回去后记得调用数组的[0]然后传入rename一遍
const processCurrentImpWhileIndexKeyExist = (Song) => {
    const processedSong = [];
    // 获取 channelImp
    const impression = Song.impression;
   // 将符合 indexKey 的项放到数组的第一个位置
    processedSong.push({ [indexKey.value]: impression[indexKey.value] });
    // 将剩下的项按原顺序放到数组的第二和第三个位置
    for (const key in impression) {
        if (key !== indexKey.value) {
            processedSong.push({ [key]: impression[key] });
        }
    }
    //在这里把颜色也放进去
    processedSong.push({color:BannerColor[Object.keys(processedSong)[0]]});
    return processedSong;
    return { color: BannerColor[Object.keys(processedSong[processedSong.length - 1])[0]] };
};

const getColor = (Song) => {
  const currImpression = Song.impression;
  let maxKey = null;
  let maxValue = -Infinity;
  for (const key in currImpression) {
    if (currImpression[key] > maxValue) {
      maxValue = currImpression[key];
      maxKey = key;
    }
  }
  return { ...Song, color: BannerColor[maxKey] || 'defaultColor' };
};


//只有定义了这个，handle方法才能暴露给父元素并让父元素调用
defineExpose({
    handleSelectedIndex,
})
const colors = [
    {color: '#f56c6c', percentage: 20},
    {color: '#e6a23c', percentage: 40},
    {color: '#5cb87a', percentage: 60},
    {color: '#1989fa', percentage: 80},
    {color: '#6f7ad3', percentage: 100},
]
const BannerColor = {
    a:'-20deg, #b721ff 0%, #21d4fd 100%',
    b:'to right, #868f96 0%, #596164 100%',
    c:'135deg, #FF7AF5 10%, #513162 100%',
    d:'to top, #c1dfc4 0%, #deecdd 100%',
    e:'45deg, #93a5cf 0%, #e4efe9 100%',
    f:'15deg, #13547a 0%, #80d0c7 100%',
    g:'to top, #ff0844 0%, #ffb199 100%',
    h:'to right, #ff758c 0%, #ff7eb3 100%',
    i:'120deg, #a1c4fd 0%, #c2e9fb 100%',
    j:'to top, #505285 0%, #585e92 12%, #65689f 25%, #7474b0 37%, #7e7ebb 50%, #8389c7 62%, #9795d4 75%, #a2a1dc 87%, #b5aee4 100%',
    k:'to right, #92fe9d 0%, #00c9ff 100%',
    l:'to top, #cd9cf2 0%, #f6f3ff 100%',
    m:'to right, #eea2a2 0%, #bbc1bf 19%, #57c6e1 42%, #b49fda 79%, #7ac5d8 100%',
    n:'to top, #e6b980 0%, #eacda3 100%',
    o:'120deg, #a6c0fe 0%, #f68084 100%'
}

function renameKeys(obj, keyMap) {
    //接收两个对象，将对象中的key进行映射，第二个映射到第一个里面去
    return Object.fromEntries(
        Object.entries(obj).map(([oldKey, value]) => [keyMap[oldKey] || oldKey, value])
    );
}

const load = () => {
    //向下滚动的时候加载数据
    CurrentPage.value += 1;
    const startIndex = (CurrentPage.value - 1) * PageSize;
    const endIndex = startIndex + PageSize;
    if (indexKey !== undefined && indexKey.value){
        if (startIndex >= 0 && endIndex <= Songs.value.length){
            SongsView.value = SongsView.value.concat(Songs.value.filter(singer => singer.impression && singer.impression[indexKey] !== undefined).slice(startIndex, endIndex));
        }
    }else {
         // 确保 startIndex 和 endIndex 在数组的有效范围内
        if (startIndex >= 0 && endIndex <= Songs.value.length) {
            // 使用 concat 将切片的数组附加到 SingersView.value
            SongsView.value = SongsView.value.concat(Songs.value.slice(startIndex, endIndex));
        }
    }
}
// 在组件挂载后执行的逻辑，主要是装载数据
onBeforeMount(() => {
    chrome.storage.local.get(['ImpInfo', 'Videos'], function (result) {
        Songs.value = result.Videos || [];//所有歌手对象数组，该数组内容不进行改变
        SongsView.value = result.Videos.slice(0, 10) || [];//当前展示歌手对象数组，通过该数组的改变从而控制展示内容
        ImpInfo.value = result.ImpInfo || [];//印象代码和印象文字的对象数组，用来转换印象为文字并展示在view上
    });
});
const handleTitleClick = (Song) => {
    //用户点击歌手右边显示的歌手名的时候新建一个标签页并打开歌手主页
    chrome.tabs.create({url: 'https://www.youtube.com/watch?v=' + Song.videoId});
};

function scrollToTop() {
  const element = infinityRef.value;
  const duration = 1000; // 动画持续时间，单位毫秒
  const start = element.scrollTop;
  const startTime = performance.now();

  function easeInOutQuart(t) {
    return t < 0.5 ? 8 * t * t * t * t : 1 - Math.pow(-2 * t + 2, 4) / 2;
  }

  function animateScroll(time) {
    const elapsedTime = time - startTime;
    const progress = Math.min(elapsedTime / duration, 1);

    element.scrollTop = start + (0 - start) * easeInOutQuart(progress);

    if (progress < 1) {
      requestAnimationFrame(animateScroll);
    }
  }

  requestAnimationFrame(animateScroll);
}

</script>

<style scoped>
.el-link:hover {
  background-color: transparent !important;
}
.infinite-list {
    height: 100%;
    padding: 0;
    margin: 0;
    list-style: none;
    position: fixed;
    left: 160px;
    top: 10%;
    width: 440px;
}

.extra-space {
  height: 60px; /* 根据需要调整高度 */
}

.Imp {
    margin-top: -17px;
}

.card-header {
    display: flex;
    justify-content: flex-start;
    align-items: center;
    height: 65px;
    width: 420px;
    overflow: hidden;
}


.card-header > * {
    margin-left: 0; /* 或者设置为其他值，根据需要调整 */
}

.show-card {
    width: 100%;
    height: 100%;
}

.show-card /deep/ .el-card__header {
    padding: 0;
}

.show-card /deep/ .el-card__body {
    padding: 0;
}

::-webkit-scrollbar {
    display: none;
}

.infinite-list .infinite-list-item {
    display: flex;
    align-items: center;
    justify-content: center;
    height: 150px;
    background: var(--el-color-primary-light-9);
    margin: 10px;
    color: var(--el-color-primary);
}

.infinite-list .infinite-list-item + .list-item {
    margin-top: 10px;
}

.progress-box {
    display: flex;
    align-items: center;
    justify-content: center;
    margin-top: 2px;
}

.fade-enter-active, .fade-leave-active {
  transition: opacity 1s ease;
}

.fade-enter-from, .fade-leave-to {
  opacity: 0;
}

.fade-enter-to, .fade-leave-from {
  visibility: visible;
  opacity: 1;
}

</style>