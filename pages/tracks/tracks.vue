<template>
	<view class="page">
		<image class="screen-img" src="/static/background/bg01.png" />
		<scroll-view class="wrap" scroll-y>
			<view class="list">
				<view v-for="(src,i) in pics" :key="i" class="cell" @tap="show(i)">
					<image class="thumb" :src="src" mode="aspectFill" />
				</view>
			</view>
		</scroll-view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				pics: [
					'/static/bookcover/雅安.png',
				],
				pdfs: [
					'https://yan0721-1316556944.cos.ap-guangzhou.myqcloud.com/yaan.pdf',
				]
			};
		},

		methods: {
			show(index) {
				console.log('点击了');
				uni.showToast({
					title: '点击生效',
					icon: 'none'
				});
				const pdfUrl = this.pdfs[index];
				// ① 先下载到本地
				uni.downloadFile({
					url: pdfUrl,
					success: (res) => {
						if (res.statusCode === 200) {
							// uni.showToast({
							// 	title: '文件路径: ' + res.tempFilePath,
							// 	icon: 'none',
							// 	// duration: 5000 // 显示时间
							// });
							// ② 再打开本地临时文件
							uni.openDocument({
								filePath: res.tempFilePath, // ✅ 临时路径
								fileType: 'pdf',
								showMenu: true,
								success: () => {
									// uni.showToast({
									// 	title: 'PDF 打开成功',
									// 	icon: 'none'
									// });
								},
								fail: (err) => {
									uni.showToast({
										title: 'PDF 打开失败: ' + err.errMsg,
										icon: 'none'
									});
								},
							});
						} else {
							uni.showToast({
								title: '下载失败',
								icon: 'none'
							});
						}
					},
					fail: () => uni.showToast({
						title: '网络错误',
						icon: 'none'
					})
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

	.list {
		display: flex;
		flex-wrap: wrap;
		gap: 20rpx;
		/* 两张图之间间隙 */
		padding: 0 10rpx;
		/* 左右留边，避免贴屏 */
	}

	.cell {
		width: calc((100% - 20rpx) / 2);
		/* 50% 宽，去掉 1 个 gap */
	}

	.thumb {
		width: 100%;
		height: 380rpx;
		/* 想多高自己调 */
		border-radius: 12rpx;
	}
</style>