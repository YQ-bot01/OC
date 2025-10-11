<template>
	<view class="page">
		<image class="bg" src="/static/background/bg01.png" mode="aspectFill" />
		<scroll-view class="list" scroll-y>
			<view v-for="(item,index) in items" :key="index" class="card" :class="{open:currOpen===index}"
				@tap="toggle(index)">
				<!-- 顶部标题栏 -->
				<view class="header">
					<view class="left">
						<image class="icon" :src="item.icon" />
						<text class="name">{{item.name}}</text>
					</view>
					<text class="arrow">▼</text>
				</view>

				<!-- 折叠内容区 -->
				<view class="detail">
					<!-- 50% 宽并居中 -->
					<view class="pic-box">
						<image class="big-pic" :src="item.pic" mode="widthFix" />
					</view>

					<!-- 描述：自然撑高，过长内部滚动 -->
					<scroll-view scroll-y class="detail-scroll">
						<text class="desc">{{item.desc}}</text>
					</scroll-view>
				</view>
			</view>
		</scroll-view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				currOpen: -1, // -1 表示全部收起
				items: [{
						name: '本命剑·安息',
						icon: '/static/about/随身物品-剑.png',
						pic: '/static/about/随身物品-剑.png',
						desc: '剑名“安息”,于冢前拾得。颇具灵性，喜光。可随心念召唤。剑柄处镶嵌两颗水晶。剑身为灰色，有小篆刻字“逝者魂安，冥途宁息”。剑穗为一只蝴蝶与一个铃铛的组合提。蝴蝶致幻，使用致幻技能时会散发香火味道，掉落纸钱和香火的会。铛能破除幻境。此外铃铛能招魂一起作战。'
					},
					{
						name: '长命锁',
						icon: '/static/about/随身物品-长命锁.png',
						pic: '/static/about/随身物品-长命锁.png',
						desc: '小金锁，刻着一个圆形的福。随记忆碎片出现。万霞山上学艺时，师兄给的生辰贺礼。上面有一道阵法，有生命危险时可唤师兄前来相助。现阵法已碎。'
					},
					{
						name: '红绳',
						icon: '/static/about/随身物品-红绳.png',
						pic: '/static/about/随身物品-红绳.png',
						desc: '仅由三股绳编起来的红色手绳。随记忆碎片出现。城东铁匠家女儿在撤离城市那一天给的红绳，说有保平安的作用。'
					},
					{
						name: '葫芦',
						icon: '/static/about/随身物品-葫芦.png',
						pic: '/static/about/随身物品-葫芦.png',
						desc: '常见样式。葫芦里装的是一抔故土。'
					},
					{
						name: '铜钱',
						icon: '/static/about/随身物品-铜钱.png',
						pic: '/static/about/随身物品-铜钱.png',
						desc: '民国通宝，当十。用于卜卦。在山上做剑修时，辅修卦术。有太多不能给自己解答的人生问题，靠算卦来解。有段时间比较穷，去天桥下面给人算命。用六爻算。用的人民币的一元硬币。路人说看起来就不靠谱。回去翻箱倒柜，翻到几个之前没花的铜钱。是人民币发行前最后一版圆形方孔的铜钱。'
					},
				]
			};
		},
		methods: {
			toggle(i) {
				this.currOpen = this.currOpen === i ? -1 : i;
			}
		}
	};
</script>

<style lang="scss" scoped>
	.page {
		height: 100vh;
		position: relative;
	}

	.bg {
		position: fixed;
		left: 0;
		top: 0;
		width: 100vw;
		height: 100vh;
		opacity: .25;
		z-index: 1;
	}

	.list {
		position: relative;
		z-index: 2;
		height: 100%;
		padding: 30rpx;
		box-sizing: border-box;
	}

	.card {
		margin-bottom: 24rpx;
		background: #fff;
		border-radius: 16px;
		box-shadow: 0 4rpx 12rpx rgba(0, 0, 0, .08);
		overflow: hidden;
		transition: all .3s;
	}

	.header {
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding: 24rpx 30rpx;
	}

	.left {
		display: flex;
		align-items: center;
	}

	.icon {
		width: 48rpx;
		height: 48rpx;
		margin-right: 20rpx;
	}

	.name {
		font-size: 30rpx;
		color: #333;
	}

	.arrow {
		font-size: 24rpx;
		color: #999;
		transition: transform .3s;
	}

	.open .arrow {
		transform: rotate(180deg);
	}

	.detail {
		max-height: 0;
		overflow: hidden;
		transition: max-height .4s ease;
	}

	.open .detail {
		/* 不再写死 1000rpx，用足够大数值即可 */
		max-height: 2000rpx;
	}

	.pic-box {
		// 50% 宽 + 居中
		display: flex;
		justify-content: center;
		padding: 0 30rpx; // 左右留边，视觉更舒服
	}

	.big-pic {
		width: 50%;
		height: auto;
		border-radius: 12rpx;
		margin-bottom: 20rpx;
	}

	.detail-scroll {
		/* 内部滚动：最高不超过 50vh，内容少就自然撑短 */
		max-height: 50vh;
		width: 90%;
		padding: 0 30rpx 24rpx;
	}

	.desc {
		font-size: 28rpx;
		line-height: 1.8;
		color: #555;
		word-break: break-all;
		/* 连续字符强制断行 */
		white-space: pre-wrap;
		/* 识别 \n 并自动换行 */
	}
</style>