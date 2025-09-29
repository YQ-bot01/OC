<template>
	<view class="page">
		<image class="screen-img" src="/static/bg01.png" />
		<scroll-view class="wrap" scroll-y>
			<image class="headShot" src="/static/YanQiHeadShot.png" />

			<view class="row"><text class="label">姓名：</text></view>
			<view class="row"><text class="value">燕期。</text></view>

			<view class="row"><text class="label">年龄：</text></view>
			<view class="row"><text class="value">失忆，出生日期不详。</text></view>

			<view class="row"><text class="label">职业：</text></view>
			<view class="row"><text class="value">剑修，旅行者。现就职于女娲基地信息科。
				</text></view>

			<view class="row"><text class="label">性格：</text></view>
			<view class="row"><text class="value">性情温和，平日寡言。</text></view>

			<view class="row"><text class="label">经历：</text></view>
			<view class="row"><text class="value">
					为挚友所救，而挚友殒。遂立空冢。暴雨后，冢平，现灵器二：一剑，一幻蝶。蝶有织梦之能。后携之远游。
				</text></view>

			<view class="row"><text class="label">生平自述：</text></view>
			<view class="row">
				<!-- 每段独立块，段首已空两格 -->
				<view v-for="(p, i) in lifeParagraphs" :key="i" class="para">
					{{ p }}
				</view>
			</view>
		</scroll-view>
	</view>
</template>

<script>
	export default {
		computed: {
			lifeParagraphs() {
				// 原始长文本
				const str = `有一个记忆里面的是非常非常重要的，亦师亦友的一个人。可能是上辈子的事情，可能是失忆前的事情。但是如果是以前的事情，这件事情却不知道为什么，毫无蛛丝马迹，无从考证。
在梦里，我是个被诬陷通敌叛国的人，但是他一直相信我是个好人，并且为我奔走。他本不必要卷入这一场阴谋里。那一天我生日，他说好时难再有，一定要约我去酒楼里，那里有上好的桂花酿，我那时最爱喝的酒。也是在那一天，他从隔壁铺子买完糕点站在酒楼外唤我的时候，我回头，眼睁睁看着他被一箭穿颈而过。我拼命想捂住那个洞，可是用手捂着，血也会用指缝里涌出来啊。他就这么死掉了。
后来我毫无记忆，懵懵懂懂的走到了一个路口。有一个人在卖肉馅儿，说可以买回去包饺子。没有人告诉我那是他，但是我又清楚的知道那是他。他被剁成了一摊碎肉，怎么就成了一摊任人宰割的碎肉。
我特别特别难过，伤心欲绝，我掉不下一滴眼泪。
梦醒之后我还是好难过，心好痛好痛。我去寻了块风水宝地，给他立了个空的，连衣冠都没有的冢。再后来有一天刮大风下大雨，冢平了，没有了。雨停之后这里多了一把剑，和一只停在香炉的蝴蝶。
剑黑漆漆的，剑柄上刻着看不懂的铭文，剑身上覆着斑斑点点的一层泥，擦不掉也洗不掉。蝴蝶煽动翅膀掉落香火和纸钱的灰。看久了，就入了幻境。幻境里，又看到他死了。幻境很真实，真实到我以为真的又见到他了，猝不及防，我又失去了。
这两件东西似是灵器，吸了我的血，认了我为主。我给这把剑取名叫安息，把蝴蝶叫做暮烬。从此每一次召唤，都是我在念你。“葬你，于我心之隅”。
我想既是出现在这里剑，而他从前也是个逍遥剑客，我便学着他的样子，带着它们到 天涯海角 游历去了。
后来又过了一段时间，从剑里面蹦出来了一个小人。我不知道他是故人如何机缘巧合留下的一部分，还是我痛彻心扉的记忆和这把剑孕育出来的他。
剑灵出现之后，剑柄上多一块水晶，它吸光，就像他一样爱晒太阳。暮烬也出现了一项新的功能，它开始可以给人造美梦，美得不真实，美得让人流泪。
小人儿让我给他取名字，我叫他春生。春天万物复苏。野火烧不尽，春风吹又生。人总要向前走，不能一直沉湎过去。不管是哪种牵绊，他终究救过我的命。用他的命换来的。不管怎么样，我总该好好活下去。`;
				return str.split('\n').filter(v => v); // 去掉空行
			}
		}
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

	.para {
		display: block;
		font-size: 30rpx;
		color: #000;
		line-height: 1.6;
		margin-bottom: 18rpx;
		/* 段间距 */
		text-indent: 2em;
		/* 每段前空两格 */
	}
</style>