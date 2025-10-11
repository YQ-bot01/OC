<!-- pages/index/index.vue -->
<template>
	<view class="page">
		<!-- 第一张图：普通全屏图 -->
		<image class="screen-img" src="/static/background/OCindex.jpg" />
		<view class="btn-box">
			<view class="btn" @tap="go('/pages/about/about')">关于</view>
			<view class="btn" @tap="go('/pages/tracks/tracks')">行迹</view>
			<view class="btn" @tap="go('/pages/study/study')">学习</view>
			<view class="btn" @tap="go('/pages/create/create')">创作</view>
			<view class="btn" @tap="go('/pages/message/message')">传信</view>
		</view>
	</view>
</template>

<script>
	export default {
		methods: {
			// 统一跳转
			go(url) {
				uni.navigateTo({
					url
				});
			}
		}
	}
</script>

<style scoped>
	/* 整张页面允许纵向滚动 */
	.page {
		height: 100%;
	}

	/* 第一张全屏图 */
	.screen-img {
		width: 100vw;
		height: 100vh;
		display: block;
	}

	/* 按钮容器：贴底居中 */
	.btn-box {
		position: absolute;
		top: 60rpx;
		right: 0%;
	}

	/* 单个按钮样式 */
	.btn {
		margin: 10rpx 0;
		padding: 15rpx 25rpx;
		background: rgb(189 174 42);
		color: #fff;
		font-size: 30rpx;
	}
</style>