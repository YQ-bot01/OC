<template>
  <view class="page">
  	<image class="screen-img" src="/static/background/bg01.png" />
  	<scroll-view class="wrap" scroll-y>
     <view class="list">
      <view v-for="(src,i) in pics" :key="i" class="cell" @tap="show(i)">
        <image class="thumb" :src="src" mode="aspectFill"/>
      </view>
     </view>
    </scroll-view>

  </view>
</template>

<script>
export default {
  data() {
    return {
      pics:[
        '/static/about/photo/1.png',
        '/static/about/photo/2.png',
        '/static/about/photo/3.png',
        '/static/about/photo/4.png',
        '/static/about/photo/5.png',
        '/static/about/photo/6.png',
        '/static/about/photo/7.png',
        '/static/about/photo/8.png',
        '/static/about/photo/9.png',
        '/static/about/photo/10.png',
        '/static/about/photo/11.png',
        '/static/about/photo/12.png',
        '/static/about/photo/13.png',
        '/static/about/photo/14.png',
     
      ],
    };
  },
  methods:{
    show(i){
      // 记录被点中的索引，一行代码弹出系统大图查看器
      uni.previewImage({
        urls:this.pics,     // 全部图片路径
        current:this.pics[i],// 当前显示第 i 张
        indicator:'number', // 底部数字指示器
        loop:true           // 允许循环滑动
      });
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
	.list{
	  display: flex;
	  flex-wrap: wrap;
	  gap: 20rpx;          /* 两张图之间间隙 */
	  padding: 0 10rpx;    /* 左右留边，避免贴屏 */
	}
	.cell{
	  width: calc((100% - 20rpx) / 2);   /* 50% 宽，去掉 1 个 gap */
	}
	.thumb{
	  width: 100%;
	  height: 380rpx;      /* 想多高自己调 */
	  border-radius: 12rpx;
	}
</style>