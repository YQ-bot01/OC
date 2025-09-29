"use strict";
const common_vendor = require("../../common/vendor.js");
const common_assets = require("../../common/assets.js");
const _sfc_main = {
  methods: {
    // 统一跳转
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
    b: common_vendor.o(($event) => $options.go("/pages/about/about")),
    c: common_vendor.o(($event) => $options.go("/pages/tracks/tracks")),
    d: common_vendor.o(($event) => $options.go("/pages/album/album")),
    e: common_vendor.o(($event) => $options.go("/pages/explore/explore")),
    f: common_vendor.o(($event) => $options.go("/pages/message/message"))
  };
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-1cf27b2a"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/index/index.js.map
