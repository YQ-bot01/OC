"use strict";
const common_vendor = require("../../common/vendor.js");
const common_assets = require("../../common/assets.js");
const _sfc_main = {
  data() {
    return {
      pics: [
        "/static/about/photo/1.png",
        "/static/about/photo/2.png",
        "/static/about/photo/3.png",
        "/static/about/photo/4.png",
        "/static/about/photo/5.png",
        "/static/about/photo/6.png",
        "/static/about/photo/7.png",
        "/static/about/photo/8.png",
        "/static/about/photo/9.png",
        "/static/about/photo/10.png",
        "/static/about/photo/11.png",
        "/static/about/photo/12.png",
        "/static/about/photo/13.png",
        "/static/about/photo/14.png"
      ]
    };
  },
  methods: {
    show(i) {
      common_vendor.index.previewImage({
        urls: this.pics,
        // 全部图片路径
        current: this.pics[i],
        // 当前显示第 i 张
        indicator: "number",
        // 底部数字指示器
        loop: true
        // 允许循环滑动
      });
    }
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: common_assets._imports_0$1,
    b: common_vendor.f($data.pics, (src, i, i0) => {
      return {
        a: src,
        b: i,
        c: common_vendor.o(($event) => $options.show(i), i)
      };
    })
  };
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/about/photo.js.map
