<template>
	<view class="page">
		<image class="screen-img" src="/static/bg01.png" />
		<image class="aboutPersn" src="/static/aboutPersn.png" mode="aspectFill" @tap="go('/pages/about/personInfo')" />
		<text class="aboutPersnTxt">个人信息</text>
		<view class="aboutPersnLine" />
		<image class="aboutWord" src="/static/aboutWord.png" mode="aspectFill" @tap="go('/pages/about/wordInfo')" />
		<text class="aboutWordTxt">四方世界</text>
		<view class="aboutWordLine" />
		<image class="aboutWeapon" src="/static/aboutWeapon.png" mode="aspectFill" @tap="go('/pages/about/weaponInfo')" />
		<text class="aboutWeaponTxt">武器装备</text>
		<view class="aboutWeaponLine" />
	</view>
</template>

<script>
	export default {
	  methods: {
	    go(url) {
	      uni.navigateTo({ url });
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

	.aboutWord {
		position: absolute;
		width: 300rpx;
		height: 300rpx;
		top: 35vh;
		right: 10vw;
	}

	.aboutWeapon {
		position: absolute;
		width: 300rpx;
		height: 400rpx;
		top: 65vh;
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

	.aboutWordTxt {
		position: absolute;
		top: 44vh;
		left: 10vw;
		font-size: 39rpx;
		color: #fff;
		background-color: #333;
	}

	.aboutWordLine {
		position: absolute;
		top: 48vh;
		left: 10vw;
		width: 35vw;
		height: 1rpx;
		background: #9E9E9E;
	}

	.aboutWeaponTxt {
		position: absolute;
		top: 75vh;
		right: 10vw;
		font-size: 39rpx;
		color: #fff;
		background-color: #333;
	}

	.aboutWeaponLine {
		position: absolute;
		top: 79vh;
		right: 10vw;
		width: 35vw;
		height: 1rpx;
		background: #9E9E9E;
	}
</style>