<template>
 <view>
   <!-- <video src="/static/start1.mp4" controls autoplay class="video"></video> -->
 <video
   id="v"
   src="/static/start1.mp4"
   autoplay
   muted
   :show-center-play-btn="false"
   :controls="false"
   objectFit="cover"
   @ended="goHome"
 />
 </view>
</template>
<style>
video {
 width: 100vw;
 height: 100vh;
}
</style>
<script>
export default {
  methods: {
    goHome() {
      // 播完立即跳转并关闭当前页
	  console.log('视频播放结束，准备跳转');
      uni.reLaunch({ url: '/pages/index/index' })
    }
  }
}
</script>