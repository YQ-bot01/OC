"use strict";
const common_vendor = require("../../common/vendor.js");
const common_assets = require("../../common/assets.js");
const _sfc_main = {
  data() {
    return {
      icons: [
        "/static/photo01.png",
        "/static/photo02.png"
      ]
    };
  },
  methods: {
    preview(idx) {
      common_vendor.index.previewImage({
        urls: this.icons,
        current: this.icons[idx]
      });
    }
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: common_assets._imports_0$2,
    b: common_vendor.f($data.icons, (img, i, i0) => {
      return {
        a: img,
        b: i,
        c: common_vendor.o(($event) => $options.preview(i), i)
      };
    })
  };
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/album/album.js.map
