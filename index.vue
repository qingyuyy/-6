<template>
  <view style="text-align: center">作者:202311000502 郭箐彧</view>
  <Article status="0" :articleData="articleData"></Article>
  <view v-if="m == 1" style="text-align: center">正在加载中</view>
  <view v-if="m == 2" style="text-align: center">已经到底了</view>
</template>

<script setup lang="ts">
import { ref } from "vue";
import { onReady, onLoad, onReachBottom } from "@dcloudio/uni-app";
import Article from "../../components/article/article.vue";
import { ARTICLEDATA } from "../../utils";

const articleData = ref<ARTICLEDATA[]>([]);
const pageNum = ref<number>(1); // => 页数
const m = ref<number>(0); // => flag / 正在加载还是已经到底
const reset = () => {
  // => 重置数据
  pageNum.value = 1; // => 重置页数
  articleData.value = []; // => 重置
};
const getMsg = (page: number) => {
  m.value = 1;
  uni.request({
    url: `https://ku.qingnian8.com/dataApi/news/newslist.php?page=${page}&cid=49`,
    success(data) {
      if ((<Array<ARTICLEDATA[]>>data.data).length == 0)
        m.value = 2; // => 显示已经无数据
      else m.value = 0;
      articleData.value = articleData.value.concat(data.data as ARTICLEDATA[]);
    },
  });
};
onLoad(() => {
  reset(); // 确保正确初始化
  getMsg(pageNum.value);
});
onReachBottom(() => {
  pageNum.value++;
  getMsg(pageNum.value);
});
</script>

<style lang="less"></style>
