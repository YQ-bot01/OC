<template>
	<view class="page">
		<image class="screen-img" src="/static/background/bg01.png" />
		<image class="aboutPersn" src="/static/about/person.png" mode="aspectFill"
			@tap="go('/pages/about/personInfo')" />
		<text class="aboutPersnTxt">身份信息</text>
		<view class="aboutPersnLine" />
		<image class="memory" src="/static/about/memory.png" mode="aspectFill" @tap="go('/pages/about/memory')" />
		<text class="memoryTxt">记忆碎片</text>
		<view class="memoryLine" />
		<image class="belongings" src="/static/about/belongings.png" mode="aspectFill"
			@tap="go('/pages/about/belongings')" />
		<text class="belongingsTxt">随身物品</text>
		<view class="belongingsLine" />
		<image class="photo" src="/static/about/photo.png" mode="aspectFill" @tap="go('/pages/about/photo')" />
		<text class="photoTxt">个人形象</text>
		<view class="photoLine" />
	</view>
</template>

<script>
	export default {
		methods: {
			go(url) {
				uni.navigateTo({
					url
				});
			}
		}
	}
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
		opacity: 0.25;
		z-index: 1;
		pointer-events: none;
	}

	.aboutPersn {
		position: absolute;
		width: 300rpx;
		height: 300rpx;
		top: 10vh;
		left: 10vw;
	}

	.aboutPersnTxt {
		position: absolute;
		top: 17vh;
		right: 10vw;
		font-size: 39rpx;
		color: #fff;
		background-color: #333;
	}

	.aboutPersnLine {
		position: absolute;
		top: 21vh;
		right: 10vw;
		width: 35vw;
		height: 1rpx;
		background: #9E9E9E;
	}

	.memory {
		position: absolute;
		width: 300rpx;
		height: 300rpx;
		top: 30vh;
		right: 10vw;
	}

	.memoryTxt {
		position: absolute;
		top: 38vh;
		left: 10vw;
		font-size: 39rpx;
		color: #fff;
		background-color: #333;
	}

	.memoryLine {
		position: absolute;
		top: 42vh;
		left: 10vw;
		width: 35vw;
		height: 1rpx;
		background: #9E9E9E;
	}

	.belongings {
		position: absolute;
		width: 300rpx;
		height: 400rpx;
		top: 50vh;
		left: 10vw;
	}

	.belongingsTxt {
		position: absolute;
		top: 61vh;
		right: 10vw;
		font-size: 39rpx;
		color: #fff;
		background-color: #333;
	}

	.belongingsLine {
		position: absolute;
		top: 65vh;
		right: 10vw;
		width: 35vw;
		height: 1rpx;
		background: #9E9E9E;
	}
	.photo {
		position: absolute;
		width: 300rpx;
		height: 320rpx;
		top: 74vh;
		right: 10vw;
	}
	
	.photoTxt {
		position: absolute;
		top: 82vh;
		left: 10vw;
		font-size: 39rpx;
		color: #fff;
		background-color: #333;
	}
	
	.photoLine {
		position: absolute;
		top: 86vh;
		left: 10vw;
		width: 35vw;
		height: 1rpx;
		background: #9E9E9E;
	}
</style>