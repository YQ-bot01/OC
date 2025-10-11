"use strict";
const common_vendor = require("../../common/vendor.js");
const common_assets = require("../../common/assets.js");
const _sfc_main = {
  data() {
    return {
      poem: {}
    };
  },
  onLoad(options) {
    if (options.poem) {
      try {
        const decodedPoem = decodeURIComponent(options.poem);
        this.poem = JSON.parse(decodedPoem);
      } catch (error) {
        common_vendor.index.__f__("error", "at pages/create/PoemDetail.vue:27", "Error parsing poem data:", error);
      }
    }
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: common_assets._imports_0$1,
    b: common_vendor.t($data.poem.title),
    c: common_vendor.t($data.poem.content)
  };
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/create/PoemDetail.js.map
