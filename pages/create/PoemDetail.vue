<template>
	<view class="page">
		<image class="screen-img" src="/static/background/bg01.png" />
		<scroll-view class="wrap" scroll-y>
			<view class="poem-detail">
				<view class="poem-title">{{ poem.title }}</view>
				<view class="poem-content">{{ poem.content }}</view>
			</view>
		</scroll-view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				poem: {}
			};
		},
		onLoad(options) {
			if (options.poem) {
				try {
					// 解码并解析传递过来的诗数据
					const decodedPoem = decodeURIComponent(options.poem);
					this.poem = JSON.parse(decodedPoem);
				} catch (error) {
					console.error('Error parsing poem data:', error);
				}
			}
		}
	};
</script>

<style>
	.page {
		height: 100%;
	}

	.screen-img {
		position: fixed;
		left: 0;
		top: 0;
		width: 100vw;
		height: 100vh;
		opacity: .25;
		z-index: 1;
		pointer-events: none;
	}

	.wrap {
		position: relative;
		z-index: 2;
		height: 100vh;
		padding: 40rpx 60rpx;
		box-sizing: border-box;
		overflow-y: auto;
	}

	.poem-detail {
		padding: 20px;
	}

	.poem-title {
		font-size: 24px;
		font-weight: bold;
		margin-bottom: 10px;
		text-align: center;
	}

	.poem-content {
		font-size: 16px;
		line-height: 1.6;
		white-space: pre-wrap;
		/* 保持换行格式 */
	}
</style>