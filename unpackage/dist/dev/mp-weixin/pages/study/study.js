"use strict";
const common_vendor = require("../../common/vendor.js");
const common_assets = require("../../common/assets.js");
const _sfc_main = {
  data() {
    return {
      shelves: [
        {
          tag: "计算机技术",
          books: [{
            name: "深度学习",
            cover: "/static/bookcover/深度学习.png",
            contentPath: "https://yan0721-1316556944.cos.ap-guangzhou.myqcloud.com/grokking%20deep%20learning-note.pdf"
          }]
        },
        {
          tag: "语言文学",
          books: [{
            name: "山海经",
            cover: "/static/bookcover/山海经.png",
            contentPath: ""
          }]
        }
      ]
    };
  },
  methods: {
    previewBook(book) {
      const pdfUrl = book.contentPath;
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
    a: common_assets._imports_0$2,
    b: common_vendor.f($data.shelves, (shelf, index, i0) => {
      return {
        a: common_vendor.t(shelf.tag),
        b: common_vendor.f(shelf.books, (book, bookIndex, i1) => {
          return common_vendor.e({
            a: book.cover
          }, book.cover ? {
            b: book.cover
          } : {
            c: common_vendor.t(book.name)
          }, {
            d: bookIndex,
            e: common_vendor.o(($event) => $options.previewBook(book), bookIndex)
          });
        }),
        c: index
      };
    })
  };
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/study/study.js.map
