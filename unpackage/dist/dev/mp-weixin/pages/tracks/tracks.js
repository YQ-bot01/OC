"use strict";
const common_vendor = require("../../common/vendor.js");
const common_assets = require("../../common/assets.js");
const _sfc_main = {
  data: () => ({
    list: [
      {
        year: "2025.08.01",
        title: "皮蛋",
        desc: "在基地外捡到严重营养不良的幼年流浪猫。依照其性格和毛色，取名皮蛋。"
      },
      {
        year: "2020.06.01",
        title: "女娲基地",
        desc: "作为初级研究员，进入女娲1号应急救援基地。执行救援任务信息保障任务。"
      },
      {
        year: "不详",
        title: "百年之约",
        desc: "误入幻境，有一个人说咱们百年之后会再见。是谁？为什么是百年？"
      },
      {
        year: "2016.09.01",
        title: "鲲鹏教育基地",
        desc: "通过能力测试，进入鲲鹏教育基地前沿科技研究院。"
      },
      {
        year: "2002.07.21",
        title: "沉痛的梦境",
        desc: "身陷囹圄，被挚友所救，而挚友因此惨死。"
      },
      {
        year: "不详",
        title: "坠亡：被安排的目击",
        desc: "目睹一位少女捧着花束，丛高楼坠亡。似乎被刻意卡准时间，究竟是要传递什么信息呢？"
      },
      {
        year: "不详",
        title: "万霞山",
        desc: "为万霞山宗门弟子。某次外出历练，伤亡惨重，宗门几近覆灭。幸存弟子无力维系，遂解散宗门，各奔他方谋生。"
      },
      {
        year: "不详",
        title: "不死鸟",
        desc: "游历中听说的传闻。在大陆最东方的鸟。太阳升起时从一直往天上飞。没有人见过这种鸟的尸体。因此叫做不死鸟。"
      }
    ]
  })
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: common_assets._imports_0$2,
    b: common_vendor.f(_ctx.list, (t, i, i0) => {
      return {
        a: common_vendor.t(t.year),
        b: common_vendor.t(t.title),
        c: common_vendor.t(t.desc),
        d: i
      };
    })
  };
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-ed97299a"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/tracks/tracks.js.map
