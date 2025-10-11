<template>
	<view class="page">
		<image class="screen-img" src="/static/background/bg03.png" />
		<scroll-view class="wrap" scroll-y>
			<view class="container">
				<view class="shelf" v-for="(shelf, index) in shelves" :key="index">
					<view class="tag">{{ shelf.tag }}</view>
					<view class="books">
						<view class="book" v-for="(book, bookIndex) in shelf.books" :key="bookIndex"
							@click="previewBook(book)">
							<view class="book-cover">
								<image v-if="book.cover" :src="book.cover" class="cover-img" mode="aspectFill"/>
								<text v-else>{{ book.name }}</text>
							</view>
						</view>
					</view>
				</view>
			</view>
		</scroll-view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				shelves: [{
						tag: '计算机技术',
						books: [{
							name: '深度学习',
							cover: '/static/bookcover/深度学习.png',
							contentPath: 'https://yan0721-1316556944.cos.ap-guangzhou.myqcloud.com/grokking%20deep%20learning-note.pdf'
						}]
					},
					{
						tag: '语言文学',
						books: [{
							name: '山海经',
							cover: '/static/bookcover/山海经.png',
							contentPath: '',
						}]
					},
				]
			};
		},
		methods: {
			previewBook(book) {
				const pdfUrl = book.contentPath;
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
	};
</script>

<style>
	.page {
		height: 100%;
		position: relative;
	}

	.screen-img {
		position: fixed;
		left: 0;
		top: 0;
		width: 100vw;
		height: 100vh;
		z-index: -1;
		pointer-events: none;
	}

	.wrap {
		position: relative;
		z-index: 1;
		height: 100vh;
		padding: 40rpx 60rpx;
		box-sizing: border-box;
		overflow-y: auto;
	}

	.container {
		display: flex;
		flex-direction: column;
		gap: 20px;
	}

	.shelf {
		background: linear-gradient(135deg, #ffffff, #f5f0e1);
		/* 蓝色渐变背景 */
		border: 1px solid rgba(0, 0, 0, 0.2);
		padding: 10px;
		border-radius: 10px;
		box-shadow: 0 8px 16px rgba(0, 0, 0, 0.2);
	}

	.tag {
		background-color: #4CAF50;
		/* 绿色标签 */
		color: white;
		padding: 5px;
		font-weight: bold;
		display: inline-block;
		margin-bottom: 10px;
		border-radius: 5px;
	}

	.books {
		display: flex;
		flex-wrap: wrap;
		gap: 10px;
	}

	.book {
		width: 100px;
		height: 150px;
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		cursor: pointer;
		border-radius: 10px;

	}


	.book-cover {
		width: 90%;
		height: 90%;
		background-color: rgba(255, 255, 255, 0.8);
		display: flex;
		justify-content: center;
		align-items: center;
		font-size: 14px;
		text-align: center;
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
		border-radius: 5px;
		box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
		color: black;
	}
	.cover-img {
			width: 100%;
			height: 100%;
			object-fit: cover; /* 确保封面图片完全适应容器 */
		}
</style>