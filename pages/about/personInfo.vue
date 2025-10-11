<template>
	<view class="page">
		<image class="screen-img" src="/static/background/bg01.png" />
		<scroll-view class="wrap" scroll-y>
			<image class="headShot" src="/static/about/YanQiHeadShot.png" />

			<view class="row"><text class="label">姓名：</text></view>
			<view class="row"><text class="value">燕期。</text></view>
			<view class="row"><text class="label">种族：</text></view>
			<view class="row"><text class="value">人类。</text></view>
			<view class="row"><text class="label">年龄：</text></view>
			<view class="row"><text class="value">失忆，出生日期不详。</text></view>

			<view class="row"><text class="label">身份：</text></view>
			<view class="row"><text class="value">剑修。旅行者。职员。
				</text></view>
			<view class="row"><text class="label">个签：</text></view>
			<view class="row"><text class="value">
					天地万物无别，皆为吾师。
				</text></view>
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
					year: '2025.01.01',
					title: '女娲基地',
					desc: '作为初级研究员，进入女娲1号应急救援基地。执行救援任务信息保障任务。'
				},
				{
					year: '不详',
					title: '百年之约',
					desc: '误入幻境，有一个人说咱们百年之后会再见。是谁？为什么是百年？'
				},
				{
					year: '2022.07.21',
					title: '沉痛的梦境',
					desc: '身陷囹圄，被挚友所救，而挚友因此惨死。'
				},
				{
					year: '2019.09.01',
					title: '鲲鹏教育基地',
					desc: '通过能力测试，进入鲲鹏教育基地前沿科技研究院。'
				},
				{
					year: '2016.09.01',
					title: '曙光中学',
					desc: '接受基础教育。'
				},
				{
					year: '不详',
					title: '万霞山',
					desc: '曾为万霞山宗门弟子。'
				},

			]
		})
	}
</script>

<style scoped>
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

	.headShot {
		width: 500rpx;
		height: 500rpx;
		display: block;
		margin: 0 auto 50rpx;
	}

	.row {
		margin-bottom: 24rpx;
	}

	/* 统一加大间距 */
	.label {
		font-size: 32rpx;
		color: #084579;
		font-weight: 600;
	}

	.value {
		font-size: 30rpx;
		color: #000;
		line-height: 1.6;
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
		left: 0rpx;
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