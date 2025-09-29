if (typeof Promise !== "undefined" && !Promise.prototype.finally) {
  Promise.prototype.finally = function(callback) {
    const promise = this.constructor;
    return this.then(
      (value) => promise.resolve(callback()).then(() => value),
      (reason) => promise.resolve(callback()).then(() => {
        throw reason;
      })
    );
  };
}
;
if (typeof uni !== "undefined" && uni && uni.requireGlobal) {
  const global = uni.requireGlobal();
  ArrayBuffer = global.ArrayBuffer;
  Int8Array = global.Int8Array;
  Uint8Array = global.Uint8Array;
  Uint8ClampedArray = global.Uint8ClampedArray;
  Int16Array = global.Int16Array;
  Uint16Array = global.Uint16Array;
  Int32Array = global.Int32Array;
  Uint32Array = global.Uint32Array;
  Float32Array = global.Float32Array;
  Float64Array = global.Float64Array;
  BigInt64Array = global.BigInt64Array;
  BigUint64Array = global.BigUint64Array;
}
;
if (uni.restoreGlobal) {
  uni.restoreGlobal(Vue, weex, plus, setTimeout, clearTimeout, setInterval, clearInterval);
}
(function(vue) {
  "use strict";
  const _imports_0$2 = "/static/OCindex.jpg";
  const _export_sfc = (sfc, props) => {
    const target = sfc.__vccOpts || sfc;
    for (const [key, val] of props) {
      target[key] = val;
    }
    return target;
  };
  const _sfc_main$8 = {
    methods: {
      // 统一跳转
      go(url) {
        uni.navigateTo({
          url
        });
      }
    }
  };
  function _sfc_render$7(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock("view", { class: "page" }, [
      vue.createCommentVNode(" 第一张图：普通全屏图 "),
      vue.createElementVNode("image", {
        class: "screen-img",
        src: _imports_0$2
      }),
      vue.createElementVNode("view", { class: "btn-box" }, [
        vue.createElementVNode("view", {
          class: "btn",
          onClick: _cache[0] || (_cache[0] = ($event) => $options.go("/pages/about/about"))
        }, "关于"),
        vue.createElementVNode("view", {
          class: "btn",
          onClick: _cache[1] || (_cache[1] = ($event) => $options.go("/pages/tracks/tracks"))
        }, "行迹"),
        vue.createElementVNode("view", {
          class: "btn",
          onClick: _cache[2] || (_cache[2] = ($event) => $options.go("/pages/album/album"))
        }, "相册"),
        vue.createElementVNode("view", {
          class: "btn",
          onClick: _cache[3] || (_cache[3] = ($event) => $options.go("/pages/explore/explore"))
        }, "探索"),
        vue.createElementVNode("view", {
          class: "btn",
          onClick: _cache[4] || (_cache[4] = ($event) => $options.go("/pages/message/message"))
        }, "传信")
      ])
    ]);
  }
  const PagesIndexIndex = /* @__PURE__ */ _export_sfc(_sfc_main$8, [["render", _sfc_render$7], ["__scopeId", "data-v-1cf27b2a"], ["__file", "E:/project/OCTest20250731/uniapptest20250926/pages/index/index.vue"]]);
  const _imports_0$1 = "/static/bg01.png";
  const _imports_1$2 = "/static/aboutPersn.png";
  const _imports_2 = "/static/aboutWord.png";
  const _imports_3 = "/static/aboutWeapon.png";
  const _sfc_main$7 = {
    methods: {
      go(url) {
        uni.navigateTo({ url });
      }
    }
  };
  function _sfc_render$6(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock("view", { class: "page" }, [
      vue.createElementVNode("image", {
        class: "screen-img",
        src: _imports_0$1
      }),
      vue.createElementVNode("image", {
        class: "aboutPersn",
        src: _imports_1$2,
        mode: "aspectFill",
        onClick: _cache[0] || (_cache[0] = ($event) => $options.go("/pages/about/personInfo"))
      }),
      vue.createElementVNode("text", { class: "aboutPersnTxt" }, "个人信息"),
      vue.createElementVNode("view", { class: "aboutPersnLine" }),
      vue.createElementVNode("image", {
        class: "aboutWord",
        src: _imports_2,
        mode: "aspectFill",
        onClick: _cache[1] || (_cache[1] = ($event) => $options.go("/pages/about/wordInfo"))
      }),
      vue.createElementVNode("text", { class: "aboutWordTxt" }, "四方世界"),
      vue.createElementVNode("view", { class: "aboutWordLine" }),
      vue.createElementVNode("image", {
        class: "aboutWeapon",
        src: _imports_3,
        mode: "aspectFill",
        onClick: _cache[2] || (_cache[2] = ($event) => $options.go("/pages/about/weaponInfo"))
      }),
      vue.createElementVNode("text", { class: "aboutWeaponTxt" }, "武器装备"),
      vue.createElementVNode("view", { class: "aboutWeaponLine" })
    ]);
  }
  const PagesAboutAbout = /* @__PURE__ */ _export_sfc(_sfc_main$7, [["render", _sfc_render$6], ["__file", "E:/project/OCTest20250731/uniapptest20250926/pages/about/about.vue"]]);
  const _imports_1$1 = "/static/YanQiHeadShot.png";
  const _sfc_main$6 = {
    computed: {
      lifeParagraphs() {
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
        return str.split("\n").filter((v) => v);
      }
    }
  };
  function _sfc_render$5(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock("view", { class: "page" }, [
      vue.createElementVNode("image", {
        class: "screen-img",
        src: _imports_0$1
      }),
      vue.createElementVNode("scroll-view", {
        class: "wrap",
        "scroll-y": ""
      }, [
        vue.createElementVNode("image", {
          class: "headShot",
          src: _imports_1$1
        }),
        vue.createElementVNode("view", { class: "row" }, [
          vue.createElementVNode("text", { class: "label" }, "姓名：")
        ]),
        vue.createElementVNode("view", { class: "row" }, [
          vue.createElementVNode("text", { class: "value" }, "燕期。")
        ]),
        vue.createElementVNode("view", { class: "row" }, [
          vue.createElementVNode("text", { class: "label" }, "年龄：")
        ]),
        vue.createElementVNode("view", { class: "row" }, [
          vue.createElementVNode("text", { class: "value" }, "失忆，出生日期不详。")
        ]),
        vue.createElementVNode("view", { class: "row" }, [
          vue.createElementVNode("text", { class: "label" }, "职业：")
        ]),
        vue.createElementVNode("view", { class: "row" }, [
          vue.createElementVNode("text", { class: "value" }, "剑修，旅行者。现就职于女娲基地信息科。 ")
        ]),
        vue.createElementVNode("view", { class: "row" }, [
          vue.createElementVNode("text", { class: "label" }, "性格：")
        ]),
        vue.createElementVNode("view", { class: "row" }, [
          vue.createElementVNode("text", { class: "value" }, "性情温和，平日寡言。")
        ]),
        vue.createElementVNode("view", { class: "row" }, [
          vue.createElementVNode("text", { class: "label" }, "经历：")
        ]),
        vue.createElementVNode("view", { class: "row" }, [
          vue.createElementVNode("text", { class: "value" }, " 为挚友所救，而挚友殒。遂立空冢。暴雨后，冢平，现灵器二：一剑，一幻蝶。蝶有织梦之能。后携之远游。 ")
        ]),
        vue.createElementVNode("view", { class: "row" }, [
          vue.createElementVNode("text", { class: "label" }, "生平自述：")
        ]),
        vue.createElementVNode("view", { class: "row" }, [
          vue.createCommentVNode(" 每段独立块，段首已空两格 "),
          (vue.openBlock(true), vue.createElementBlock(
            vue.Fragment,
            null,
            vue.renderList($options.lifeParagraphs, (p, i) => {
              return vue.openBlock(), vue.createElementBlock(
                "view",
                {
                  key: i,
                  class: "para"
                },
                vue.toDisplayString(p),
                1
                /* TEXT */
              );
            }),
            128
            /* KEYED_FRAGMENT */
          ))
        ])
      ])
    ]);
  }
  const PagesAboutPersonInfo = /* @__PURE__ */ _export_sfc(_sfc_main$6, [["render", _sfc_render$5], ["__scopeId", "data-v-996abc24"], ["__file", "E:/project/OCTest20250731/uniapptest20250926/pages/about/personInfo.vue"]]);
  const _sfc_main$5 = {};
  function _sfc_render$4(_ctx, _cache) {
    return null;
  }
  const PagesAboutWordInfo = /* @__PURE__ */ _export_sfc(_sfc_main$5, [["render", _sfc_render$4], ["__file", "E:/project/OCTest20250731/uniapptest20250926/pages/about/wordInfo.vue"]]);
  const _imports_0 = "/static/bg02.png";
  const _imports_1 = "/static/weaponHeadShot.png";
  const _sfc_main$4 = {};
  function _sfc_render$3(_ctx, _cache) {
    return vue.openBlock(), vue.createElementBlock("view", { class: "page" }, [
      vue.createElementVNode("image", {
        class: "screen-img",
        src: _imports_0
      }),
      vue.createElementVNode("scroll-view", {
        class: "wrap",
        "scroll-y": ""
      }, [
        vue.createElementVNode("view", { class: "row" }, [
          vue.createElementVNode("text", { class: "label" }, "本命武器：")
        ]),
        vue.createElementVNode("image", {
          class: "headShot",
          src: _imports_1,
          mode: "aspectFill"
        }),
        vue.createElementVNode("view", { class: "row" }, [
          vue.createElementVNode("text", { class: "value" }, " 本命武器，为剑与蝴蝶双灵器的融合体。可分离使用。武器颇具灵性，对阳光情有独钟。\\n 剑柄处镶嵌宝石，此宝石并非初始存在，而是后来自行显现的。剑身上以小篆镌刻铭文“逝者魂安，冥途宁息”。\\n 剑穗大致为蝴蝶形状，名为暮烬，在使用时散发香火气息，能让对手陷入幻境。铃铛也为后来自行显现，具有破除幻境、使人恢复清醒的能力。\\n ")
        ])
      ])
    ]);
  }
  const PagesAboutWeaponInfo = /* @__PURE__ */ _export_sfc(_sfc_main$4, [["render", _sfc_render$3], ["__file", "E:/project/OCTest20250731/uniapptest20250926/pages/about/weaponInfo.vue"]]);
  const _sfc_main$3 = {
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
  function _sfc_render$2(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock("view", { class: "page" }, [
      vue.createElementVNode("image", {
        class: "bg",
        src: _imports_0$1,
        mode: "aspectFill"
      }),
      vue.createElementVNode("scroll-view", {
        class: "box",
        "scroll-y": ""
      }, [
        vue.createElementVNode("view", { class: "timeline" }, [
          (vue.openBlock(true), vue.createElementBlock(
            vue.Fragment,
            null,
            vue.renderList(_ctx.list, (t, i) => {
              return vue.openBlock(), vue.createElementBlock("view", {
                class: "item",
                key: i
              }, [
                vue.createElementVNode("view", { class: "dot" }),
                vue.createElementVNode("view", { class: "content" }, [
                  vue.createElementVNode(
                    "view",
                    { class: "year" },
                    vue.toDisplayString(t.year),
                    1
                    /* TEXT */
                  ),
                  vue.createElementVNode(
                    "view",
                    { class: "title" },
                    vue.toDisplayString(t.title),
                    1
                    /* TEXT */
                  ),
                  vue.createElementVNode(
                    "view",
                    { class: "desc" },
                    vue.toDisplayString(t.desc),
                    1
                    /* TEXT */
                  )
                ])
              ]);
            }),
            128
            /* KEYED_FRAGMENT */
          ))
        ]),
        vue.createCommentVNode(" 底隙 "),
        vue.createElementVNode("view", { style: { "height": "40rpx" } })
      ])
    ]);
  }
  const PagesTracksTracks = /* @__PURE__ */ _export_sfc(_sfc_main$3, [["render", _sfc_render$2], ["__scopeId", "data-v-ed97299a"], ["__file", "E:/project/OCTest20250731/uniapptest20250926/pages/tracks/tracks.vue"]]);
  const _sfc_main$2 = {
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
        uni.previewImage({
          urls: this.icons,
          current: this.icons[idx]
        });
      }
    }
  };
  function _sfc_render$1(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock("view", { class: "page" }, [
      vue.createElementVNode("image", {
        class: "screen-img",
        src: _imports_0$1
      }),
      vue.createElementVNode("scroll-view", {
        class: "wrap",
        "scroll-y": ""
      }, [
        vue.createElementVNode("view", { class: "icon-box" }, [
          (vue.openBlock(true), vue.createElementBlock(
            vue.Fragment,
            null,
            vue.renderList($data.icons, (img, i) => {
              return vue.openBlock(), vue.createElementBlock("view", {
                class: "img-box",
                key: i,
                onClick: ($event) => $options.preview(i)
              }, [
                vue.createElementVNode("image", {
                  class: "icon",
                  src: img,
                  mode: "aspectFit"
                }, null, 8, ["src"])
              ], 8, ["onClick"]);
            }),
            128
            /* KEYED_FRAGMENT */
          ))
        ])
      ])
    ]);
  }
  const PagesAlbumAlbum = /* @__PURE__ */ _export_sfc(_sfc_main$2, [["render", _sfc_render$1], ["__file", "E:/project/OCTest20250731/uniapptest20250926/pages/album/album.vue"]]);
  const _sfc_main$1 = {};
  function _sfc_render(_ctx, _cache) {
    return null;
  }
  const PagesExploreExplore = /* @__PURE__ */ _export_sfc(_sfc_main$1, [["render", _sfc_render], ["__file", "E:/project/OCTest20250731/uniapptest20250926/pages/explore/explore.vue"]]);
  __definePage("pages/index/index", PagesIndexIndex);
  __definePage("pages/about/about", PagesAboutAbout);
  __definePage("pages/about/personInfo", PagesAboutPersonInfo);
  __definePage("pages/about/wordInfo", PagesAboutWordInfo);
  __definePage("pages/about/weaponInfo", PagesAboutWeaponInfo);
  __definePage("pages/tracks/tracks", PagesTracksTracks);
  __definePage("pages/album/album", PagesAlbumAlbum);
  __definePage("pages/explore/explore", PagesExploreExplore);
  function formatAppLog(type, filename, ...args) {
    if (uni.__log__) {
      uni.__log__(type, filename, ...args);
    } else {
      console[type].apply(console, [...args, filename]);
    }
  }
  const _sfc_main = {
    onLaunch: function() {
      formatAppLog("log", "at App.vue:4", "App Launch");
    },
    onShow: function() {
      formatAppLog("log", "at App.vue:7", "App Show");
    },
    onHide: function() {
      formatAppLog("log", "at App.vue:10", "App Hide");
    }
  };
  const App = /* @__PURE__ */ _export_sfc(_sfc_main, [["__file", "E:/project/OCTest20250731/uniapptest20250926/App.vue"]]);
  function createApp() {
    const app = vue.createVueApp(App);
    return {
      app
    };
  }
  const { app: __app__, Vuex: __Vuex__, Pinia: __Pinia__ } = createApp();
  uni.Vuex = __Vuex__;
  uni.Pinia = __Pinia__;
  __app__.provide("__globalStyles", __uniConfig.styles);
  __app__._component.mpType = "app";
  __app__._component.render = () => {
  };
  __app__.mount("#app");
})(Vue);
