<template>
	<view class="page">
		<image class="bg" src="/static/bg01.png" mode="aspectFill" />
		<scroll-view class="box" scroll-y>
			<view class="timeline">
				<view class="item" v-for="(t,i) in list" :key="i">
					<view class="dot" />
					<view class="content">
						<view class="year">{{ t.year }}</view>
						<view class="title">{{ t.title }}</view>
						<view class="desc">{{ t.desc }}</view>
					</view>
				</view>
			</view>
			<!-- 底隙 -->
			<view style="height: 40rpx" />
		</scroll-view>
	</view>
</template>

<script>
	export default {
		data: () => ({
			list: [{
					year: '2025.08.01',
					title: '皮蛋',
					desc: '在基地外捡到严重营养不良的幼年流浪猫。依照其性格和毛色，取名皮蛋。'
				},
				{
					year: '2020.06.01',
					title: '女娲基地',
					desc: '作为初级研究员，进入女娲1号应急救援基地。执行救援任务信息保障任务。'
				},
				{
					year: '不详',
					title: '百年之约',
					desc: '误入幻境，有一个人说咱们百年之后会再见。是谁？为什么是百年？'
				},
				{
					year: '2016.09.01',
					title: '鲲鹏教育基地',
					desc: '通过能力测试，进入鲲鹏教育基地前沿科技研究院。'
				},
				{
					year: '2002.07.21',
					title: '沉痛的梦境',
					desc: '身陷囹圄，被挚友所救，而挚友因此惨死。'
				},
				{
					year: '不详',
					title: '坠亡：被安排的目击',
					desc: '目睹一位少女捧着花束，丛高楼坠亡。似乎被刻意卡准时间，究竟是要传递什么信息呢？'
				},
				{
					year: '不详',
					title: '万霞山',
					desc: '为万霞山宗门弟子。某次外出历练，伤亡惨重，宗门几近覆灭。幸存弟子无力维系，遂解散宗门，各奔他方谋生。'
				},
				{
					year: '不详',
					title: '不死鸟',
					desc: '游历中听说的传闻。在大陆最东方的鸟。太阳升起时从一直往天上飞。没有人见过这种鸟的尸体。因此叫做不死鸟。'
				},
			]
		})
	}
</script>
<style scoped>
	page,
	.page {
		height: 100%;
	}

	.bg {
		position: fixed;
		left: 0;
		top: 0;
		width: 100vw;
		height: 100vh;
		opacity: .25;
		z-index: 1;
		pointer-events: none;
	}

	.box {
		position: relative;
		z-index: 2;
		height: 100vh;
		padding: 40rpx;
		box-sizing: border-box;
	}

	.timeline {
		padding-left: 40rpx;
		margin-top: 5vh;
		position: relative;
	}

	.timeline::before {
		/* 竖线 */
		content: '';
		position: absolute;
		left: 20rpx;
		top: 0;
		bottom: 0;
		width: 2rpx;
		background: #084579;
	}

	.item {
		display: flex;
		margin-bottom: 50rpx;
	}

	.dot {
		/* 圆点 */
		width: 16rpx;
		height: 16rpx;
		border-radius: 50%;
		background: #084579;
		margin-right: 30rpx;
		margin-top: 8rpx;
		flex-shrink: 0;
	}

	.content {
		flex: 1;
	}

	.year {
		font-size: 26rpx;
		color: #084579;
		font-weight: 600;
	}

	.title {
		font-size: 32rpx;
		color: #222;
		margin: 6rpx 0;
		font-weight: 600 
	}

	.desc {
		font-size: 28rpx;
		color: #555;
		line-height: 1.6;
	}
</style>