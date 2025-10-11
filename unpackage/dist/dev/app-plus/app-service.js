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
  const _imports_0$2 = "/static/background/OCindex.jpg";
  const _export_sfc = (sfc, props) => {
    const target = sfc.__vccOpts || sfc;
    for (const [key, val] of props) {
      target[key] = val;
    }
    return target;
  };
  const _sfc_main$a = {
    methods: {
      // 统一跳转
      go(url) {
        uni.navigateTo({
          url
        });
      }
    }
  };
  function _sfc_render$9(_ctx, _cache, $props, $setup, $data, $options) {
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
          onClick: _cache[2] || (_cache[2] = ($event) => $options.go("/pages/study/study"))
        }, "学习"),
        vue.createElementVNode("view", {
          class: "btn",
          onClick: _cache[3] || (_cache[3] = ($event) => $options.go("/pages/create/create"))
        }, "创作"),
        vue.createElementVNode("view", {
          class: "btn",
          onClick: _cache[4] || (_cache[4] = ($event) => $options.go("/pages/message/message"))
        }, "传信")
      ])
    ]);
  }
  const PagesIndexIndex = /* @__PURE__ */ _export_sfc(_sfc_main$a, [["render", _sfc_render$9], ["__scopeId", "data-v-1cf27b2a"], ["__file", "E:/project/OCTest20250731/uniapptest20250926/pages/index/index.vue"]]);
  const _imports_0$1 = "/static/background/bg01.png";
  const _imports_1$1 = "/static/about/person.png";
  const _imports_2 = "/static/about/memory.png";
  const _imports_3 = "/static/about/belongings.png";
  const _imports_4 = "/static/about/photo.png";
  const _sfc_main$9 = {
    methods: {
      go(url) {
        uni.navigateTo({
          url
        });
      }
    }
  };
  function _sfc_render$8(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock("view", { class: "page" }, [
      vue.createElementVNode("image", {
        class: "screen-img",
        src: _imports_0$1
      }),
      vue.createElementVNode("image", {
        class: "aboutPersn",
        src: _imports_1$1,
        mode: "aspectFill",
        onClick: _cache[0] || (_cache[0] = ($event) => $options.go("/pages/about/personInfo"))
      }),
      vue.createElementVNode("text", { class: "aboutPersnTxt" }, "身份信息"),
      vue.createElementVNode("view", { class: "aboutPersnLine" }),
      vue.createElementVNode("image", {
        class: "memory",
        src: _imports_2,
        mode: "aspectFill",
        onClick: _cache[1] || (_cache[1] = ($event) => $options.go("/pages/about/memory"))
      }),
      vue.createElementVNode("text", { class: "memoryTxt" }, "记忆碎片"),
      vue.createElementVNode("view", { class: "memoryLine" }),
      vue.createElementVNode("image", {
        class: "belongings",
        src: _imports_3,
        mode: "aspectFill",
        onClick: _cache[2] || (_cache[2] = ($event) => $options.go("/pages/about/belongings"))
      }),
      vue.createElementVNode("text", { class: "belongingsTxt" }, "随身物品"),
      vue.createElementVNode("view", { class: "belongingsLine" }),
      vue.createElementVNode("image", {
        class: "photo",
        src: _imports_4,
        mode: "aspectFill",
        onClick: _cache[3] || (_cache[3] = ($event) => $options.go("/pages/about/photo"))
      }),
      vue.createElementVNode("text", { class: "photoTxt" }, "个人形象"),
      vue.createElementVNode("view", { class: "photoLine" })
    ]);
  }
  const PagesAboutAbout = /* @__PURE__ */ _export_sfc(_sfc_main$9, [["render", _sfc_render$8], ["__file", "E:/project/OCTest20250731/uniapptest20250926/pages/about/about.vue"]]);
  const _imports_1 = "/static/about/YanQiHeadShot.png";
  const _sfc_main$8 = {
    data: () => ({
      list: [
        {
          year: "2025.08.01",
          title: "皮蛋",
          desc: "在基地外捡到严重营养不良的幼年流浪猫。依照其性格和毛色，取名皮蛋。"
        },
        {
          year: "2025.01.01",
          title: "女娲基地",
          desc: "作为初级研究员，进入女娲1号应急救援基地。执行救援任务信息保障任务。"
        },
        {
          year: "不详",
          title: "百年之约",
          desc: "误入幻境，有一个人说咱们百年之后会再见。是谁？为什么是百年？"
        },
        {
          year: "2022.07.21",
          title: "沉痛的梦境",
          desc: "身陷囹圄，被挚友所救，而挚友因此惨死。"
        },
        {
          year: "2019.09.01",
          title: "鲲鹏教育基地",
          desc: "通过能力测试，进入鲲鹏教育基地前沿科技研究院。"
        },
        {
          year: "2016.09.01",
          title: "曙光中学",
          desc: "接受基础教育。"
        },
        {
          year: "不详",
          title: "万霞山",
          desc: "曾为万霞山宗门弟子。"
        }
      ]
    })
  };
  function _sfc_render$7(_ctx, _cache, $props, $setup, $data, $options) {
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
          src: _imports_1
        }),
        vue.createElementVNode("view", { class: "row" }, [
          vue.createElementVNode("text", { class: "label" }, "姓名：")
        ]),
        vue.createElementVNode("view", { class: "row" }, [
          vue.createElementVNode("text", { class: "value" }, "燕期。")
        ]),
        vue.createElementVNode("view", { class: "row" }, [
          vue.createElementVNode("text", { class: "label" }, "种族：")
        ]),
        vue.createElementVNode("view", { class: "row" }, [
          vue.createElementVNode("text", { class: "value" }, "人类。")
        ]),
        vue.createElementVNode("view", { class: "row" }, [
          vue.createElementVNode("text", { class: "label" }, "年龄：")
        ]),
        vue.createElementVNode("view", { class: "row" }, [
          vue.createElementVNode("text", { class: "value" }, "失忆，出生日期不详。")
        ]),
        vue.createElementVNode("view", { class: "row" }, [
          vue.createElementVNode("text", { class: "label" }, "身份：")
        ]),
        vue.createElementVNode("view", { class: "row" }, [
          vue.createElementVNode("text", { class: "value" }, "剑修。旅行者。职员。 ")
        ]),
        vue.createElementVNode("view", { class: "row" }, [
          vue.createElementVNode("text", { class: "label" }, "个签：")
        ]),
        vue.createElementVNode("view", { class: "row" }, [
          vue.createElementVNode("text", { class: "value" }, " 天地万物无别，皆为吾师。 ")
        ]),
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
        ])
      ])
    ]);
  }
  const PagesAboutPersonInfo = /* @__PURE__ */ _export_sfc(_sfc_main$8, [["render", _sfc_render$7], ["__scopeId", "data-v-996abc24"], ["__file", "E:/project/OCTest20250731/uniapptest20250926/pages/about/personInfo.vue"]]);
  const _sfc_main$7 = {
    data() {
      return {
        chapters: [
          `我小时候在私塾念书，和城门校尉家的儿子走得近，常去他家串门聊天。听得多了，心里慢慢攒下点忧患意识，觉得我未来要担起重任的，怎么着也得能文能武才行。跟父母说了这想法后，八岁那年，我在私塾学完礼仪规矩和启蒙读物，就动身去万霞山拜师。那是本地挺有实力的宗门，既教武也教文化，有自己的一套教学法子，里头的人都还算正直。
上山后，我选了个看着道骨仙风的老头子拜师，觉着他实力肯定不弱，学问应该也不浅。可拜师后才知道，师父是常年闭关的那种人，我只好跟着师兄。师兄要管不少宗门事务，就算他得空，我也不忍心耽搁他修炼的进度。我不太好总缠着他，所以除了按规矩定时跟他汇报学习进度，偶尔凑在一起说几句话，或是他主动来找我，其余时候我多在藏书阁看书，或者找宗门里其他弟子切磋请教。家里条件不算差，每次请教完，我会请他们吃顿饭，一来二去，在宗门里人缘倒还不错。
有时我犯懒不想练剑，会有宗门里的人找上门来，问要不要切磋。我不忍心浪费送上门的机会，便跟着练。虽说师门没怎么严管我的修炼，可论实力，不分年纪和入门时长，我在宗门里倒也能排得个中上。
上山第三年，师父一直闭关未出。记得应该是腊月了，掌门师叔去整理宗门名册，发现师父命灯已经灭了。我那时候才惊觉，修炼之人除了执行危险任务或被人所杀这种意外，原来寿命也和常人一样有限。
腊月二十八年关，也是我的生日。师父刚走，我本以为生日就这么过了，没想到师兄在那天送了我一枚长命锁。他说，瞧见我前阵子难过，但又忙着琐事，今天终于是得空了，能跟我长谈一番。
他说生老病死是常事，修炼的人不过是身体比常人结实些，不可能寿与天齐。他说希望我能慢慢接受，接受岁月的流逝，接受生命的逝去。怕是对我而言太过勉强，他又说我年纪尚小，难过也正常。送这锁，是盼着我能活久点，最好能成个“老不死的”。他说锁上布了道阵法，万一我遇上危险，他能感知到，会来救我。他说，有他在，我定能平平安安，不管怎样，肯定不会让我比他走在他的前面。`,
          `十六岁那年，其他师门的一个师弟找到我，说听外头传来的消息，我家所在的那座城好像要出事，让我赶紧下山回家看看。
我连夜下了山，才发现城里城外已经打起来了，仗打得很焦灼，到处都乱糟糟的。父亲早已经安排人组织居民转移，可还有些人不肯走。有守着自己铺子不愿挪窝的，也有惦记着城外田地怕被糟蹋的。我只好挨家挨户去劝，除了亮明少城主的身份，偶尔也会提一嘴自己在万霞山修炼的事。劝人的时候没什么章法，连哄带骗是常事，实在说不通了，就装模作样掐着手指“算”一卦，软硬兼施，总算把这些人都劝动了。
城东的铁匠铺老板是最后几个不肯走的。他说自己会打铁，真到了紧要关头，能帮着打兵器，算后备力量，没必要跟着撤。我跟他磨了小半天，说再怎么着，他算城民。留在这里，我们还得分心保护他，他这才松了口，同意撤离。
临走前，她女儿塞给我一根红绳。说这红绳是前阵子她爹去寺庙求来的，本意是用来保她健康平安，但现在觉得我比她更用得上。她说他们出城后肯定能平安，我虽是修炼的人，可现在打仗，不比平时，总归是危险的。
我收下了她的心意。希望这场仗打完，我们都还活着。
`,
          `这场仗一开始打得胶着，后来就成了我们被单方面的碾压。对方用了我不知道的武器，他们士兵也像人形兵器一样，不怕痛，不知疲惫。
打了一阵，我们这边也有人开始异化。可是异化的方向是随机的。有人有的变强了，更加适应适合作战；可糟糕的是，有些士兵突然会了诗词歌赋，还变得身娇体软，肩不能扛手不能提。更加糟糕的事情是，我们已经快弹尽粮绝了。
从前我看过一本话本，里头写在末世，为了文明的延续，一步步放弃了很多人。先是羸弱的老年人，再是不能打仗也无法生育的平民，接着只剩下军人，最后的最后只剩军人中的精英。
那时候我不理解，甚至鄙夷，怨恨这样的做法。太多太多的人被抛弃在这一场末世之中，我不是中龙凤，我凭什么就要被这样无情的舍弃掉。为什么转移安全地的时候，不能带上我。明明稍微施舍一些，就可能继续活下去。
可如今我站在这座城楼上，我明白了。我想不出更好的办法，我不得不舍弃一部分人。就算万人唾骂，我只能这么做。仅剩的粮草，我只能分给还能守着这座城的人。那些伤员，那些倒霉的分化到诗词歌赋能力的人，哪怕他们曾经立功，他们也再不能得到任何东西了。
绝望之际，竟是我师兄，带着从不插手城邦之战的万霞山弟子赶来。原本师兄打算只身前来，路上被我在山上的好友碰到，他们也得知了此事。虽知私自下山乃是重罪，但他们仍然来了。
来不及休整，我们便开始商量对策。不能把我们的士兵传走，也不能传走敌人。传走我们的人，他们会被当做逃兵，就算暂时活着之后也只剩死路一条。传送敌人更是不行，他们就是危险源，扔到哪哪就被祸害。所以我们只能把自己传送到敌后方，擒贼擒王。
敌人的营地有结界，我们只传到山脚下，然后手脚并用的爬悬崖爬上去。再一路潜伏过去找那股异变能量的源头。
我们没有想到前行的道路如此艰难。就算能以一敌百。十个人也只抵得过一千。敌人不知疲倦的战斗，好像永远杀不尽。
我的朋友们，杀累了，提不动刀的，被捅死了；精神力枯竭的，被射的暗箭刺死了；为了掩护剩下的人离源头更近的，留下来断后，也死了。
到最后谁也不剩了，师兄也死了。我不知道为什么独独是我活下来，为什么要让我活下来。明明谁来处理这个祸患都可以。就因为关乎到我的城？为什么不先让自己活着，这座城市这与他们何干，哪里值得他们用性命来帮我。
还好我找到了那一坨东西，还好我没在找到源头前就死掉。我炸了那处能量反应堆，敌人果然很快虚弱下来，之前能随手召风雨雷电的能力没了，只能用剑劈砍。我想，城防军应该总算能喘口气了。就算我没办法活着回去，我也能够放心了。城门校尉和他儿子都是能够托付的人。
在我将死未死弥留之际，我看见对方的头领走进来。身后还跟着一个人。我定睛一看，怎么是在宗门里有过一面之缘的师姐！
头领开口说话，他说，我有一个好消息，还有一个坏消息，你想先听哪一个？坏消息是我们的能量源被摧毁了，我又要再杀好多人才能搭一个新的……好消息是，你的城，炸了，灰飞烟灭。 嘣……你听到了吗？我还有一个好消息，我决定放你回去亲眼看看。你能活着，高兴吗？
我不信。他也一定是唬我的。他一定要在我以为自己能活的时候杀了我，我看过这样的画本。他怎么可能留下我的性命，他怎么可能不斩草除根。
我将信将疑地走到门口。回头看了一眼。看到师姐对着我拉开了她的弓。我心想果然如此，我果然回不去了。
可是我没死，只是师兄留给我的长命锁，上面的阵法彻底碎了。从前师兄说，阵法有松动，他就会赶来。可现在阵法碎成粉末，他也来不了了，再也来不了了。
我没法画阵，也施不了法术，半死不活地往城里爬。我想等我爬回城里，说不定仗已经打赢了。
我不知道走了多久。我从来没有觉得回城的路这样远。走到城门口，不，已经没有城门了。原来他真的没有骗我。原来这里真的已经成了一片废墟。那，我爹娘呢？校尉叔叔呢？我九岁前的私塾里的同窗呢。他们也成了这里扬起的灰吗？
我瘫坐在这片废墟上的时候。我看到了铁匠。他们在搬砖垒墙。我竟然笑了。在这么一个伤亡惨重伤心之致的时刻，我竟然笑了。还有人活着，有人活着。
父母不在了，我就是新的城主。我还有那么多需要安抚的子民，还有满城的废墟。我要重建啊，要带着他们重新生活。我不是那个有人庇护的小孩子了。其实我早就到了该承担责任的年纪。只是我从前跑到天远地远的地方逍遥快活。
我忙着清点人数和损失的时候，万霞山戒律堂的长老来了，带来三堂会审的判决。这场风波因我而起，念及过往和我现在的身份，只判我逐出宗门。
逐出就逐出吧，就算要我回山受罚，我也脱不开身。但我没想到，朝廷也来人了。说要押我回去问责。没办法，抗旨是杀头的重罪。我只能匆匆把城主令牌交给铁匠，毕竟他是居民里，曾经说过自己能当半个后备军的人。
铁匠只知道我要去远方，嘱咐我带一抔故乡的土，说水土不服拉肚子时能冲水喝。我听了他的话。只不过我想的是，如果我真的一去不返，客死他乡，也许凭着这一抔土，我的灵魂还能飘回故乡。
`,
          `我背负了通敌叛国的罪名，被软禁在帝京之内。但好歹没有把我关进大牢。虽有眼线跟随，但还能自由行走。
有位朋友，一直相信我是个好人，并且为我奔走。他本不必要卷入这一场阴谋里。
那一天我生日，他说好时难再有，一定要约我去酒楼里，那里有上好的桂花酿，我那时最爱喝的酒。也是在那一天，他从隔壁铺子买完糕点站在酒楼外唤我的时候，我回头，眼睁睁看着他被一箭穿颈而过。我拼命想捂住那个洞，可是用手捂着，血也会用指缝里涌出来啊。他就这么死掉了。
后来我毫无记忆，懵懵懂懂的走到了一个路口。有一个人在卖肉馅儿，说可以买回去包饺子。没有人告诉我那是他，但是我又清楚的知道那是他。他被剁成了一摊碎肉，怎么就成了一摊任人宰割的碎肉。
我特别特别难过，伤心欲绝，我掉不下一滴眼泪。
`,
          `这些记忆，像是一场冗长的，沉痛的梦。梦醒了，我好难过。心好痛好痛。我丢失了大部分记忆，我不知道我的家在哪里。这里的家，或者那段记忆里的家，我都不知道。所以我去另寻了块风水宝地，给那些逝去的人，立了一个冢。
后来有一天刮大风下大雨，冢平了，没有了。雨停之后这里多了一把剑，和一只停在香炉上的蝴蝶。剑灰扑扑的，刻着看不懂的铭文。蝴蝶煽动翅膀掉落香火和纸钱的灰。看久了，就入了幻境。幻境很真实，真实到我以为真的又见到了他们，鲜活的他们。可是猝不及防，梦碎了。
这两件东西似是灵器，吸了我的血，认了我为主。
我给这把剑取名叫安息。每一次召唤，那便是我再一次向上天祈求。我不求消解我的罪孽，只求别让他们痛苦。一如我曾在墓前叩首，愿他们能够安息。
我以痛苦喂养它。我越痛苦，斩杀恶灵的时候，它能发挥的能量越大。可是后来我越痛苦，就越憎恨自己，憎恨这个世界。我想死，可每次似乎都被一双手掐着脖子，拎回人间。我靠一次次接近死亡，活着。
后来剑柄上莫名多一块水晶，它喜欢光亮的地方，喜欢晒太阳，好像总在告诉我，要心向光明。
那只成为剑穗的蝴蝶，也莫名多了一个铃铛，一挥剑叮当作响，召来不知谁的亡魂与我并肩作战。有时在幻境中，它也会叮铃作响把我唤醒，它从不让我沉沦。
我本以为，我会独自一人行走过万水千山。直到后来我有了一个人作伴，他说他叫春生。春生，春生。野火烧不尽，春风吹又生。我不知道他是故人如何机缘巧合留下的一部分，还是我痛彻心扉的记忆和这把剑孕育出来新的灵魂。
人总要向前走。不管过往如何，我总该好好活下去。就算过往让我感到痛苦万分，但过往也曾给予过温暖。就算我还会流泪，我也会一直前行，并期待着未来。也期待也许未来某一天和他们重逢，我能告诉他们，放心，我好好的长大了。
`
        ],
        currIndex: 0
      };
    },
    computed: {
      /* 把 \n 换成 <br>，并给每一段包 <p>，利用 css text-indent 实现首行缩进 */
      htmlStr() {
        return this.chapters[this.currIndex].split("\n").map((line) => `<p class="para">${line}</p>`).join("");
      }
    }
  };
  function _sfc_render$6(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock("view", { class: "page" }, [
      vue.createElementVNode("image", {
        class: "screen-img",
        src: _imports_0$1
      }),
      vue.createCommentVNode(" 绿色外框 "),
      vue.createElementVNode("view", { class: "white-box" }, [
        vue.createCommentVNode(" 滚动正文 "),
        vue.createElementVNode("scroll-view", {
          class: "box-scroll",
          "scroll-y": ""
        }, [
          vue.createElementVNode("view", {
            class: "story-txt",
            innerHTML: $options.htmlStr
          }, null, 8, ["innerHTML"]),
          vue.createCommentVNode(' <text class="story-txt" >{{ chapters[currIndex] }}</text> ')
        ])
      ]),
      vue.createCommentVNode(" 6 章按钮 "),
      vue.createElementVNode("view", { class: "chapter-bar" }, [
        (vue.openBlock(true), vue.createElementBlock(
          vue.Fragment,
          null,
          vue.renderList($data.chapters, (text, idx) => {
            return vue.openBlock(), vue.createElementBlock("button", {
              key: idx,
              class: vue.normalizeClass(["chapter-btn", { active: $data.currIndex === idx }]),
              onClick: ($event) => $data.currIndex = idx
            }, vue.toDisplayString(idx + 1), 11, ["onClick"]);
          }),
          128
          /* KEYED_FRAGMENT */
        ))
      ])
    ]);
  }
  const PagesAboutMemory = /* @__PURE__ */ _export_sfc(_sfc_main$7, [["render", _sfc_render$6], ["__file", "E:/project/OCTest20250731/uniapptest20250926/pages/about/memory.vue"]]);
  const _sfc_main$6 = {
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
  function _sfc_render$5(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock("view", { class: "page" }, [
      vue.createElementVNode("image", {
        class: "bg",
        src: _imports_0$1,
        mode: "aspectFill"
      }),
      vue.createElementVNode("scroll-view", {
        class: "list",
        "scroll-y": ""
      }, [
        (vue.openBlock(true), vue.createElementBlock(
          vue.Fragment,
          null,
          vue.renderList($data.items, (item, index) => {
            return vue.openBlock(), vue.createElementBlock("view", {
              key: index,
              class: vue.normalizeClass(["card", { open: $data.currOpen === index }]),
              onClick: ($event) => $options.toggle(index)
            }, [
              vue.createCommentVNode(" 顶部标题栏 "),
              vue.createElementVNode("view", { class: "header" }, [
                vue.createElementVNode("view", { class: "left" }, [
                  vue.createElementVNode("image", {
                    class: "icon",
                    src: item.icon
                  }, null, 8, ["src"]),
                  vue.createElementVNode(
                    "text",
                    { class: "name" },
                    vue.toDisplayString(item.name),
                    1
                    /* TEXT */
                  )
                ]),
                vue.createElementVNode("text", { class: "arrow" }, "▼")
              ]),
              vue.createCommentVNode(" 折叠内容区 "),
              vue.createElementVNode("view", { class: "detail" }, [
                vue.createCommentVNode(" 50% 宽并居中 "),
                vue.createElementVNode("view", { class: "pic-box" }, [
                  vue.createElementVNode("image", {
                    class: "big-pic",
                    src: item.pic,
                    mode: "widthFix"
                  }, null, 8, ["src"])
                ]),
                vue.createCommentVNode(" 描述：自然撑高，过长内部滚动 "),
                vue.createElementVNode("scroll-view", {
                  "scroll-y": "",
                  class: "detail-scroll"
                }, [
                  vue.createElementVNode(
                    "text",
                    { class: "desc" },
                    vue.toDisplayString(item.desc),
                    1
                    /* TEXT */
                  )
                ])
              ])
            ], 10, ["onClick"]);
          }),
          128
          /* KEYED_FRAGMENT */
        ))
      ])
    ]);
  }
  const PagesAboutBelongings = /* @__PURE__ */ _export_sfc(_sfc_main$6, [["render", _sfc_render$5], ["__scopeId", "data-v-623404a0"], ["__file", "E:/project/OCTest20250731/uniapptest20250926/pages/about/belongings.vue"]]);
  const _sfc_main$5 = {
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
        uni.previewImage({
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
  function _sfc_render$4(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock("view", { class: "page" }, [
      vue.createElementVNode("image", {
        class: "screen-img",
        src: _imports_0$1
      }),
      vue.createElementVNode("scroll-view", {
        class: "wrap",
        "scroll-y": ""
      }, [
        vue.createElementVNode("view", { class: "list" }, [
          (vue.openBlock(true), vue.createElementBlock(
            vue.Fragment,
            null,
            vue.renderList($data.pics, (src, i) => {
              return vue.openBlock(), vue.createElementBlock("view", {
                key: i,
                class: "cell",
                onClick: ($event) => $options.show(i)
              }, [
                vue.createElementVNode("image", {
                  class: "thumb",
                  src,
                  mode: "aspectFill"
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
  const PagesAboutPhoto = /* @__PURE__ */ _export_sfc(_sfc_main$5, [["render", _sfc_render$4], ["__file", "E:/project/OCTest20250731/uniapptest20250926/pages/about/photo.vue"]]);
  function formatAppLog(type, filename, ...args) {
    if (uni.__log__) {
      uni.__log__(type, filename, ...args);
    } else {
      console[type].apply(console, [...args, filename]);
    }
  }
  const _sfc_main$4 = {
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
        formatAppLog("log", "at pages/tracks/tracks.vue:29", "点击了");
        uni.showToast({
          title: "点击生效",
          icon: "none"
        });
        const pdfUrl = this.pdfs[index];
        uni.downloadFile({
          url: pdfUrl,
          success: (res) => {
            if (res.statusCode === 200) {
              uni.openDocument({
                filePath: res.tempFilePath,
                // ✅ 临时路径
                fileType: "pdf",
                showMenu: true,
                success: () => {
                },
                fail: (err) => {
                  uni.showToast({
                    title: "PDF 打开失败: " + err.errMsg,
                    icon: "none"
                  });
                }
              });
            } else {
              uni.showToast({
                title: "下载失败",
                icon: "none"
              });
            }
          },
          fail: () => uni.showToast({
            title: "网络错误",
            icon: "none"
          })
        });
      }
    }
  };
  function _sfc_render$3(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock("view", { class: "page" }, [
      vue.createElementVNode("image", {
        class: "screen-img",
        src: _imports_0$1
      }),
      vue.createElementVNode("scroll-view", {
        class: "wrap",
        "scroll-y": ""
      }, [
        vue.createElementVNode("view", { class: "list" }, [
          (vue.openBlock(true), vue.createElementBlock(
            vue.Fragment,
            null,
            vue.renderList($data.pics, (src, i) => {
              return vue.openBlock(), vue.createElementBlock("view", {
                key: i,
                class: "cell",
                onClick: ($event) => $options.show(i)
              }, [
                vue.createElementVNode("image", {
                  class: "thumb",
                  src,
                  mode: "aspectFill"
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
  const PagesTracksTracks = /* @__PURE__ */ _export_sfc(_sfc_main$4, [["render", _sfc_render$3], ["__file", "E:/project/OCTest20250731/uniapptest20250926/pages/tracks/tracks.vue"]]);
  const _imports_0 = "/static/background/bg03.png";
  const _sfc_main$3 = {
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
        uni.downloadFile({
          url: pdfUrl,
          success: (res) => {
            if (res.statusCode === 200) {
              uni.openDocument({
                filePath: res.tempFilePath,
                // ✅ 临时路径
                fileType: "pdf",
                showMenu: true,
                success: () => {
                },
                fail: (err) => {
                  uni.showToast({
                    title: "PDF 打开失败: " + err.errMsg,
                    icon: "none"
                  });
                }
              });
            } else {
              uni.showToast({
                title: "下载失败",
                icon: "none"
              });
            }
          },
          fail: () => uni.showToast({
            title: "网络错误",
            icon: "none"
          })
        });
      }
    }
  };
  function _sfc_render$2(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock("view", { class: "page" }, [
      vue.createElementVNode("image", {
        class: "screen-img",
        src: _imports_0
      }),
      vue.createElementVNode("scroll-view", {
        class: "wrap",
        "scroll-y": ""
      }, [
        vue.createElementVNode("view", { class: "container" }, [
          (vue.openBlock(true), vue.createElementBlock(
            vue.Fragment,
            null,
            vue.renderList($data.shelves, (shelf, index) => {
              return vue.openBlock(), vue.createElementBlock("view", {
                class: "shelf",
                key: index
              }, [
                vue.createElementVNode(
                  "view",
                  { class: "tag" },
                  vue.toDisplayString(shelf.tag),
                  1
                  /* TEXT */
                ),
                vue.createElementVNode("view", { class: "books" }, [
                  (vue.openBlock(true), vue.createElementBlock(
                    vue.Fragment,
                    null,
                    vue.renderList(shelf.books, (book, bookIndex) => {
                      return vue.openBlock(), vue.createElementBlock("view", {
                        class: "book",
                        key: bookIndex,
                        onClick: ($event) => $options.previewBook(book)
                      }, [
                        vue.createElementVNode("view", { class: "book-cover" }, [
                          book.cover ? (vue.openBlock(), vue.createElementBlock("image", {
                            key: 0,
                            src: book.cover,
                            class: "cover-img",
                            mode: "aspectFill"
                          }, null, 8, ["src"])) : (vue.openBlock(), vue.createElementBlock(
                            "text",
                            { key: 1 },
                            vue.toDisplayString(book.name),
                            1
                            /* TEXT */
                          ))
                        ])
                      ], 8, ["onClick"]);
                    }),
                    128
                    /* KEYED_FRAGMENT */
                  ))
                ])
              ]);
            }),
            128
            /* KEYED_FRAGMENT */
          ))
        ])
      ])
    ]);
  }
  const PagesStudyStudy = /* @__PURE__ */ _export_sfc(_sfc_main$3, [["render", _sfc_render$2], ["__file", "E:/project/OCTest20250731/uniapptest20250926/pages/study/study.vue"]]);
  const _sfc_main$2 = {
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
          formatAppLog("error", "at pages/create/PoemDetail.vue:27", "Error parsing poem data:", error);
        }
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
        vue.createElementVNode("view", { class: "poem-detail" }, [
          vue.createElementVNode(
            "view",
            { class: "poem-title" },
            vue.toDisplayString($data.poem.title),
            1
            /* TEXT */
          ),
          vue.createElementVNode(
            "view",
            { class: "poem-content" },
            vue.toDisplayString($data.poem.content),
            1
            /* TEXT */
          )
        ])
      ])
    ]);
  }
  const PagesCreatePoemDetail = /* @__PURE__ */ _export_sfc(_sfc_main$2, [["render", _sfc_render$1], ["__file", "E:/project/OCTest20250731/uniapptest20250926/pages/create/PoemDetail.vue"]]);
  const _sfc_main$1 = {
    data() {
      return {
        chapters: [
          {
            title: "第一章 人类",
            poems: [
              {
                title: "致我素未蒙面的朋友",
                content: `2017年，相识相知。 
2019年，我们成为熟悉的陌生人。 
同年，我从四川来到江苏求学。 
2023年6月，我将要离开。 

七年。 
我决定毕业前久与你告别。 
6月19日，我只身去往福建。
 在一座小岛上，我买了一束寄往你身边的花。 

此刻我正眺望你曾踏足的礁石。 
明日我将离去，三年，或许十年，或许永远 。
岁月之间，山水相隔。

——2019年6月30日
`
              },
              {
                title: "卦辞",
                content: `20岁，我给自己起卦。
我能等到一个爱我的人吗，终其一生。

我问，会有一个很爱我很爱我的人吗，固执的，不放手的，孤独残破的灵魂。
我太害怕孤独，不如拉着另一个疯子入地狱。
卦象说，路途艰险，难成佳偶。

我问，我会平淡的过完一生吗，平凡的，平庸的。会有一个人向我伸手吗，如春日暖阳，柔和清风。
卦象说，大吉之兆，会如愿的。

我不喜欢这个结果。
噩梦永远比光亮安心，死亡边缘的凄美永远惊心动魄。
我不甘平凡，连死亡也想染上悲壮的颜色。

他第一次出现在我眼前，是一个冬天。
温和儒雅，却不怒自威。
黑色半框眼镜，黑色的大衣，墨绿色围巾，笔直修长的腿，吐出的烟圈和骨节分明的手。

我花了很长时间，进入他的公司，成为他最得力的手下，和他最满意的床伴。
我跟了他两年，然后，
生意，人情，我被他送给了另一个人。
意料之中又意料之外的无情。

兜兜转转又过去好几年，也许是厌倦，也许是恐惧，我离开了这个城市，连同过往一并割裂。

我开始流浪，像乞丐一样流浪。从一个城市到另一个城市，最后在一个不怎么下雨的城市定居。

那一天，阳光很好，一切都很好。
我从理发店出来，路过烤鸭店，一个抱着花的小女孩迎面跑过来，然后他从人群中窜到我的面前。
高高瘦瘦的，比我高半个头。
黑色的卫衣，火锅店的围裙，小臂上的纹身，还有，闪着细碎阳光的耳钉。

我拒绝了他的邀请，他却问我，下次可以吗，我答应了。
没有联系方式，没有凭证的许诺，他却高高兴兴地跑回了店里。
小傻子独一份的快乐和少年气。

后来我去了很多次火锅店，赖上了他，拐走了他。
我们开过奶茶店，小超市，最后开了一家小小的花店，养了一只小小的猫。
大吉之兆，一切如愿。
`
              }
            ]
          },
          {
            title: "第二章 梦境",
            poems: [
              {
                title: "不死鸟",
                content: `这里有常年不化的坚冰和永不枯死的树 
有一种生于天地间的鸟
在黎明时从树梢振翅而飞 
而后追随太阳，不断西行，不断升空 
直至日落时分，发出命中最凄厉的鸣叫 
尸身化为尘埃飘散空中 

人们没有见过它的死亡 
于是称它们为 
不死鸟
`
              },
              {
                title: "十月二十八 洪水",
                content: `暗黃的水 浑浊的水 
不可阻挡的水 
于是窗框碎裂 

心脏悸动 于梦中醒来 
惊叫声 哭喊声 
跑动声 

泥沙灌入 
掩埋 尸体 
于是窒息 下坠 

天边隐约的血红 
是黎明 
还是另一场天灾

——2023年10月18日 梦中
`
              },
              {
                title: "蔷薇",
                content: `我从客厅抬头，正好能看到对面的屋顶。
她穿着鹅黄色的裙子，站在楼顶修剪蔷薇的花枝。粉红的花朵开了满满一竹篱，几支花从楼顶缓缓垂下。 
我想到楼下的老奶奶。老奶奶带着她四年级的小孙女在院子里散步。小女孩讲学校里的 朋友，讲飞进窗子的鸟，讲课文里小女孩撑开雨衣，保护墙角的蔷薇花，小女孩问:“奶奶，蔷薇是什么样的。” 
于是我又想起了她。她问我“阿乐，快乐 是什么样的。” 
“他们说快乐是控制不住的笑，是上扬的 嘴角，是闪着光的眼睛。” 
“可是阿乐，我好像没有过，我也没见过你。”
那一天，她失约了，直到太阳落山。
第二天我没有等到她，第三天依旧没有。 
直到我收到一封信，信上寥寥几笔：“阿乐，但愿你能寻到快乐。”

我惊慌失措地起身，信纸被衣摆扫落到地上。信封里的蔷薇花瓣打着旋落下，于是信 纸慢慢染上刺目的红，像斑驳的梅，也像飞溅的血。 
我从客厅抬头，与她遥遥对视，她捧着新剪下的花枝一跃而下。花瓣也打着旋落下。 
砰——
是谁心脏爆炸的声音？
`
              },
              {
                title: "双生",
                content: `我视你为救世主 
末世 战争 死亡 
你拿着长剑挡在我的面前 
你是我此生遇见第一人 

无意听见你的呓语 
你是冷漠疏离的执剑者 
是拼命伪装自己的完美主义者 
是遍录不到幸福的苦命人 

神明坠落 高墙尽断 
你是我无意发现的宝藏 

画地为囚 
心是永远的监牢 
我听见你的咆哮 
拆掉它 然后吞噬我

爱我吧 
给我带上专属于你的项圈 
留下独属于你的伤痕 
暴力与欲望纠缠的爱 

我知道这是你最快乐的事情 
向你坦白 
这也是我确认活着的方式 
焦虑 恐惧 荒凉 
孤独 绝望 漫天的恨 
别再渴望谁来救赎谁 
两个残破的灵魂 
只有拥抱彼此
才得以苟延残喘 

当明白我们漫长的一生只剩下彼此 
接受吧 我们热烈永不背叛的爱 
要永远永远记得我 
永远永远爱着我

我们是最密不可分的爱人 
无论失去谁 
都会走向死亡 
杀死自己或者杀死世界 

他们笑我的爱荒唐 
笑你是一片虚无 
是他们 不懂得爱情的真理 
他们妄图我们刀剑相向 
可笑至极 

若某天见我曝尸荒野 
殉情是我们死亡的唯一方式

`
              }
            ]
          },
          {
            title: "第三章 情绪",
            poems: [
              {
                title: "嘘 别哭",
                content: `亲爱的 
别哭泣 
当一下颗星星掉落的时候 
我将与你永眠
——2023年12月22日
`
              },
              {
                title: "失心",
                content: `上天安排了一段姻缘 
却问我是不是丢了什么 
我不知道，不敢回答 

到最后我们天人两隔 
我才知道，不知何时，不知为何，不知是什么 
原来丢掉的是我一颗炽热的心
——2024年1月1日
`
              },
              {
                title: "给某的信（一）",
                content: `亲爱的某，到北京半年，深刻感受到北京航线的繁忙。每一次拾 头，都能看到飞行的尾迹。我时常猜测，有没有一架飞机正飞往你的方向。 
——2024年1月11日
`
              },
              {
                title: "给某的信（二）",
                content: `亲爱的某，幸福的定义量什么？一种弥漫的浅谈的忧伤？一种不可靠近的美好的脆弱？还是一刻欢愉之后的长久的怅然若失？ 
——2024年1月13日
`
              },
              {
                title: "给某的信（三）",
                content: `亲爱的某，在午夜的车站，我有一丝孤独。于是我想象你是一只绿色眼睛的猫，想象你我是相互依偎的少 年。我希望神抽走我 的助骨，为你捏一个身体，好让你来到我身边。
——2024年2月1日
`
              },
              {
                title: "给某的信（四）",
                content: `春风吹对，空气中浮动着洗发水的气味。像一味中药，又苦又甜，辛辣酸涩，五味除杂。就像人这一生。 
——2024年3月1日
`
              },
              {
                title: "残阳",
                content: `我曾经有一把刀。我给它取各叫残阳。是衰颓的，也是鲜红的。 
我曾用悲伤、恐惧、愤怒、怨恨， 喂养它。它是把好刀，足够锋利，足够 砍下仇人的头颅。可它也是一把凶刀。 凶刀噬主，所以后来我成了一个疯子。 

我们应当活着，平安的活着，自由痛快的活着。活着，然后去看万里彩霞。

注：残阳是记忆中曾经使用刀。现在早已不知道哪里去了，就让这把刀永远的埋藏着吧。
`
              },
              {
                title: "渐进自由",
                content: `风和日丽，阳光明媚，眼前的一切都发着光。我们拉着手，向前，向光明，向未来奔去。快一些，再快一些， 景象在倒退，风从身旁掠过。我们从放 肆的奔跑中感受到无限的自由和快乐， 于是发自心底的大笑。 我们拉着手转 圈，像梦一样快活，可这不是梦，这就是真实。
——2024年6月6日
`
              },
              {
                title: "野草",
                content: `年幼时人总渴望长大，可年岁不会停留在最好的年纪。所以渐渐的，我们厌恶不可逃避的岁月流逝。人难以再对未来满怀期望，所以怀念过往，所以伤春悲秋，所以灵魂变得苦涩，变得沉重。我曾幻想自己是蝴蝶，下百次从高台坠落，以寻求疯狂的自由与快乐。可我们终要活着，要请醒的活着。要知道生命的意义，要生生不息，要被烈火灼烧而不死。 
——2025年1月19日
`
              }
            ]
          }
        ]
      };
    },
    methods: {
      goToDetail(poem) {
        uni.navigateTo({
          url: "/pages/create/PoemDetail?poem=" + encodeURIComponent(JSON.stringify(poem))
        });
      }
    }
  };
  function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock("view", { class: "page" }, [
      vue.createElementVNode("image", {
        class: "screen-img",
        src: _imports_0$1
      }),
      vue.createElementVNode("scroll-view", {
        class: "wrap",
        "scroll-y": ""
      }, [
        vue.createElementVNode("view", { class: "container" }, [
          (vue.openBlock(true), vue.createElementBlock(
            vue.Fragment,
            null,
            vue.renderList($data.chapters, (chapter, index) => {
              return vue.openBlock(), vue.createElementBlock("view", {
                class: "chapter",
                key: index
              }, [
                vue.createElementVNode(
                  "view",
                  { class: "chapter-title" },
                  vue.toDisplayString(chapter.title),
                  1
                  /* TEXT */
                ),
                vue.createElementVNode("view", { class: "poems" }, [
                  (vue.openBlock(true), vue.createElementBlock(
                    vue.Fragment,
                    null,
                    vue.renderList(chapter.poems, (poem, poemIndex) => {
                      return vue.openBlock(), vue.createElementBlock("view", {
                        class: "poem",
                        key: poemIndex,
                        onClick: ($event) => $options.goToDetail(poem)
                      }, [
                        vue.createElementVNode(
                          "view",
                          { class: "poem-title" },
                          vue.toDisplayString(poem.title),
                          1
                          /* TEXT */
                        )
                      ], 8, ["onClick"]);
                    }),
                    128
                    /* KEYED_FRAGMENT */
                  ))
                ])
              ]);
            }),
            128
            /* KEYED_FRAGMENT */
          ))
        ])
      ])
    ]);
  }
  const PagesCreateCreate = /* @__PURE__ */ _export_sfc(_sfc_main$1, [["render", _sfc_render], ["__file", "E:/project/OCTest20250731/uniapptest20250926/pages/create/create.vue"]]);
  __definePage("pages/index/index", PagesIndexIndex);
  __definePage("pages/about/about", PagesAboutAbout);
  __definePage("pages/about/personInfo", PagesAboutPersonInfo);
  __definePage("pages/about/memory", PagesAboutMemory);
  __definePage("pages/about/belongings", PagesAboutBelongings);
  __definePage("pages/about/photo", PagesAboutPhoto);
  __definePage("pages/tracks/tracks", PagesTracksTracks);
  __definePage("pages/study/study", PagesStudyStudy);
  __definePage("pages/create/PoemDetail", PagesCreatePoemDetail);
  __definePage("pages/create/create", PagesCreateCreate);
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
