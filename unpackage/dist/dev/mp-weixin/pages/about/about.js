"use strict";
const common_vendor = require("../../common/vendor.js");
const common_assets = require("../../common/assets.js");
const _sfc_main = {
  methods: {
    go(url) {
      common_vendor.index.navigateTo({
        url
      });
    }
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: common_assets._imports_0$1,
    b: common_assets._imports_1,
    c: common_vendor.o(($event) => $options.go("/pages/about/personInfo")),
    d: common_assets._imports_2,
    e: common_vendor.o(($event) => $options.go("/pages/about/memory")),
    f: common_assets._imports_3,
    g: common_vendor.o(($event) => $options.go("/pages/about/belongings")),
    h: common_assets._imports_4,
    i: common_vendor.o(($event) => $options.go("/pages/about/photo"))
  };
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/about/about.js.map
