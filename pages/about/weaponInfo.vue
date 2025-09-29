<template>
	<view class="page">
		<image class="screen-img" src="/static/bg02.png" />
		<scroll-view class="wrap" scroll-y>
			<view class="row"><text class="label">本命武器：</text></view>
			<image class="headShot" src="/static/weaponHeadShot.png" mode="aspectFill" />

			<view class="row">
				<text class="value">
					本命武器，为剑与蝴蝶双灵器的融合体。可分离使用。武器颇具灵性，对阳光情有独钟。\n
					剑柄处镶嵌宝石，此宝石并非初始存在，而是后来自行显现的。剑身上以小篆镌刻铭文“逝者魂安，冥途宁息”。\n
					剑穗大致为蝴蝶形状，名为暮烬，在使用时散发香火气息，能让对手陷入幻境。铃铛也为后来自行显现，具有破除幻境、使人恢复清醒的能力。\n
				</text>
			</view>
		</scroll-view>
	</view>
</template>


<script>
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
		position: relative;
		z-index: 2;
		height: 100vh;
		padding: 40rpx 60rpx;
		box-sizing: border-box;
		overflow-y: auto;
	}

	.headShot {
		width: 75vw;
		height: 80vh;
		display: block;
	}

	.row {

		margin-bottom: 10vh;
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
</style>