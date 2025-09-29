<template>
	<view class="page">
		<image class="screen-img" src="/static/bg01.png" />
		<scroll-view class="wrap" scroll-y>
			<view class="icon-box">
			    <view
			      class="img-box"
			      v-for="(img, i) in icons"
			      :key="i"
			      @tap="preview(i)"
			    >
			      <image class="icon" :src="img" mode="aspectFit" />
			    </view>
			  </view>
		</scroll-view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				icons: [
					'/static/photo01.png',
					'/static/photo02.png'
				]
			};
		},
	 methods: {
		preview(idx) {
		  uni.previewImage({
		    urls: this.icons,
		    current: this.icons[idx]
		  });
		}
	  }
	};
</script>

<style>
	.page {
		height: 100vh;
		width: 100vw;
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
		height: 100vh;
		padding: 0 60rpx;
		box-sizing: border-box;
		overflow-y: auto;
	}

	.img-box {
		background: #ffffff;
		/* 填充白色 */
		border-radius: 12rpx;
		/* 圆角，按需 */
		padding: 16rpx;
		/* 图与白边间距，按需 */
		z-index: 3;
		/* 高于背景图（z-index:1）即可 */
	}

	.icon-box {
		display: grid;
		grid-template-columns: 1fr 1fr;
		/* 两列等宽 */
		gap: 5vw;
		/* 列间隙 + 行间隙 */
		padding-top: 40rpx;
	}

	.icon {
		width: 100%;
		/* 撑满列宽 */
		height: 25vh;
		/* 你原来的高 */
		object-fit: contain;
	}
</style>