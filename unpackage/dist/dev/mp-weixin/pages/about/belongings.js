"use strict";
const common_vendor = require("../../common/vendor.js");
const common_assets = require("../../common/assets.js");
const _sfc_main = {
  data() {
    return {
      currOpen: -1,
      // -1 表示全部收起
      items: [
        {
          name: "本命剑·安息",
          icon: "/static/about/随身物品-剑.png",
          pic: "/static/about/随身物品-剑.png",
          desc: "剑名“安息”,于冢前拾得。颇具灵性，喜光。可随心念召唤。剑柄处镶嵌两颗水晶。剑身为灰色，有小篆刻字“逝者魂安，冥途宁息”。剑穗为一只蝴蝶与一个铃铛的组合提。蝴蝶致幻，使用致幻技能时会散发香火味道，掉落纸钱和香火的会。铛能破除幻境。此外铃铛能招魂一起作战。"
        },
        {
          name: "长命锁",
          icon: "/static/about/随身物品-长命锁.png",
          pic: "/static/about/随身物品-长命锁.png",
          desc: "小金锁，刻着一个圆形的福。随记忆碎片出现。万霞山上学艺时，师兄给的生辰贺礼。上面有一道阵法，有生命危险时可唤师兄前来相助。现阵法已碎。"
        },
        {
          name: "红绳",
          icon: "/static/about/随身物品-红绳.png",
          pic: "/static/about/随身物品-红绳.png",
          desc: "仅由三股绳编起来的红色手绳。随记忆碎片出现。城东铁匠家女儿在撤离城市那一天给的红绳，说有保平安的作用。"
        },
        {
          name: "葫芦",
          icon: "/static/about/随身物品-葫芦.png",
          pic: "/static/about/随身物品-葫芦.png",
          desc: "常见样式。葫芦里装的是一抔故土。"
        },
        {
          name: "铜钱",
          icon: "/static/about/随身物品-铜钱.png",
          pic: "/static/about/随身物品-铜钱.png",
          desc: "民国通宝，当十。用于卜卦。在山上做剑修时，辅修卦术。有太多不能给自己解答的人生问题，靠算卦来解。有段时间比较穷，去天桥下面给人算命。用六爻算。用的人民币的一元硬币。路人说看起来就不靠谱。回去翻箱倒柜，翻到几个之前没花的铜钱。是人民币发行前最后一版圆形方孔的铜钱。"
        }
      ]
    };
  },
  methods: {
    toggle(i) {
      this.currOpen = this.currOpen === i ? -1 : i;
    }
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: common_assets._imports_0$1,
    b: common_vendor.f($data.items, (item, index, i0) => {
      return {
        a: item.icon,
        b: common_vendor.t(item.name),
        c: item.pic,
        d: common_vendor.t(item.desc),
        e: index,
        f: $data.currOpen === index ? 1 : "",
        g: common_vendor.o(($event) => $options.toggle(index), index)
      };
    })
  };
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-623404a0"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/about/belongings.js.map
