<template>
	<view class="wrap" v-for='(item,index) in articleData' @click="detail(item)">
		<view class="pic">
			<image :src="item.picurl" mode="widthFix"></image>
		</view>
		<view class="out">
			<text class="title" v-text="item.title"></text>
			<view class="msg" v-if="status == '0'">
				<text class="author" v-text="item.author"></text>
				<text class="views" v-text="item.hits"></text>
			</view>
			<view class="time" v-if="status == '1'">
				<text>浏览时间: {{item.looktime}}</text>
			</view>
		</view>
	</view>
</template>

<script setup lang="ts">
	import { onReady } from '@dcloudio/uni-app'
	import {ref,defineProps} from 'vue'
	import {ARTICLEDATA,LOCALSTORAGEARTICLEDATA} from '../../utils'
	const props = defineProps<{
		status : string ,
		articleData : ARTICLEDATA[] | LOCALSTORAGEARTICLEDATA[]
	}>()
	const detail = (item:ARTICLEDATA) => {
		uni.navigateTo({
			url:`/pages/articleDetail/articleDetail?cid=${item.classid}&id=${item.id}`
		})
	}
	onReady(() => {
		console.log("组件加载成功")
	})
</script>

<style lang="less">
	.wrap {
		margin-top: 20rpx;
		padding: 0 30rpx;
		height: 200rpx;
		display: flex;
		align-items: flex-start;

		.pic {
			display: flex;
			align-items: flex-start;
			justify-content: center;
			width: 200rpx;
			height: 140rpx;
			margin-top: 30rpx;

			image {
				width: 180rpx;
				height: 140rpx;
				object-fit: cover;
				border-radius: 8rpx;
			}
		}

		.out {
			flex: 1;
			padding: 20rpx;
			height: 160rpx;
			display: flex;
			flex-direction: column;
			justify-content: space-between;
			
			.title {
				letter-spacing: 0;
				overflow: hidden;
				display: -webkit-box;
				text-overflow: ellipsis;
				-webkit-line-clamp: 2;
				/*要显示的行数*/
				-webkit-box-orient: vertical;
				font-size: 40rpx;
				height: 80rpx;
				line-height: 40rpx;
				margin-bottom: 10rpx;
			}

			.msg {
				font-size: 25rpx;
				height: 30rpx;
				display: flex;
				align-items: center;
					
				.author {
					margin-right: 20rpx;
				}
			}
		}
	}
</style>