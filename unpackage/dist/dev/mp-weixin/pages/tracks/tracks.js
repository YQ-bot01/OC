"use strict";
const common_vendor = require("../../common/vendor.js");
const common_assets = require("../../common/assets.js");
const _sfc_main = {
  data() {
    return {
      pics: [
        "/static/bookcover/雅安.png"
      ],
      pdfs: [
        "https://yan0721-1316556944.cos.ap-guangzhou.myqcloud.com/yaan.pdf"
      ]
    };
  },
  methods: {
    show(index) {
      common_vendor.index.__f__("log", "at pages/tracks/tracks.vue:29", "点击了");
      common_vendor.index.showToast({
        title: "点击生效",
        icon: "none"
      });
      const pdfUrl = this.pdfs[index];
      common_vendor.index.downloadFile({
        url: pdfUrl,
        success: (res) => {
          if (res.statusCode === 200) {
            common_vendor.index.openDocument({
              filePath: res.tempFilePath,
              // ✅ 临时路径
              fileType: "pdf",
              showMenu: true,
              success: () => {
              },
              fail: (err) => {
                common_vendor.index.showToast({
                  title: "PDF 打开失败: " + err.errMsg,
                  icon: "none"
                });
              }
            });
          } else {
            common_vendor.index.showToast({
              title: "下载失败",
              icon: "none"
            });
          }
        },
        fail: () => common_vendor.index.showToast({
          title: "网络错误",
          icon: "none"
        })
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
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/tracks/tracks.js.map
