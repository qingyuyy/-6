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
  const ON_LOAD = "onLoad";
  const ON_READY = "onReady";
  const ON_REACH_BOTTOM = "onReachBottom";
  function formatAppLog(type, filename, ...args) {
    if (uni.__log__) {
      uni.__log__(type, filename, ...args);
    } else {
      console[type].apply(console, [...args, filename]);
    }
  }
  const createLifeCycleHook = (lifecycle, flag = 0) => (hook, target = vue.getCurrentInstance()) => {
    !vue.isInSSRComponentSetup && vue.injectHook(lifecycle, hook, target);
  };
  const onLoad = /* @__PURE__ */ createLifeCycleHook(
    ON_LOAD,
    2
    /* HookFlags.PAGE */
  );
  const onReady = /* @__PURE__ */ createLifeCycleHook(
    ON_READY,
    2
    /* HookFlags.PAGE */
  );
  const onReachBottom = /* @__PURE__ */ createLifeCycleHook(
    ON_REACH_BOTTOM,
    2
    /* HookFlags.PAGE */
  );
  const _sfc_main$3 = /* @__PURE__ */ vue.defineComponent({
    __name: "article",
    props: {
      status: { type: String, required: true },
      articleData: { type: Array, required: true }
    },
    setup(__props, { expose: __expose }) {
      __expose();
      const props = __props;
      const detail = (item) => {
        uni.navigateTo({
          url: `/pages/articleDetail/articleDetail?cid=${item.classid}&id=${item.id}`
        });
      };
      onReady(() => {
        formatAppLog("log", "at components/article/article.vue:33", "组件加载成功");
      });
      const __returned__ = { props, detail };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  });
  const _export_sfc = (sfc, props) => {
    const target = sfc.__vccOpts || sfc;
    for (const [key, val] of props) {
      target[key] = val;
    }
    return target;
  };
  function _sfc_render$2(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(true), vue.createElementBlock(
      vue.Fragment,
      null,
      vue.renderList($props.articleData, (item, index) => {
        return vue.openBlock(), vue.createElementBlock("view", {
          class: "wrap",
          onClick: ($event) => $setup.detail(item)
        }, [
          vue.createElementVNode("view", { class: "pic" }, [
            vue.createElementVNode("image", {
              src: item.picurl,
              mode: "widthFix"
            }, null, 8, ["src"])
          ]),
          vue.createElementVNode("view", { class: "out" }, [
            vue.createElementVNode("text", {
              class: "title",
              textContent: vue.toDisplayString(item.title)
            }, null, 8, ["textContent"]),
            $props.status == "0" ? (vue.openBlock(), vue.createElementBlock("view", {
              key: 0,
              class: "msg"
            }, [
              vue.createElementVNode("text", {
                class: "author",
                textContent: vue.toDisplayString(item.author)
              }, null, 8, ["textContent"]),
              vue.createElementVNode("text", {
                class: "views",
                textContent: vue.toDisplayString(item.hits)
              }, null, 8, ["textContent"])
            ])) : vue.createCommentVNode("v-if", true),
            $props.status == "1" ? (vue.openBlock(), vue.createElementBlock("view", {
              key: 1,
              class: "time"
            }, [
              vue.createElementVNode(
                "text",
                null,
                "浏览时间: " + vue.toDisplayString(item.looktime),
                1
                /* TEXT */
              )
            ])) : vue.createCommentVNode("v-if", true)
          ])
        ], 8, ["onClick"]);
      }),
      256
      /* UNKEYED_FRAGMENT */
    );
  }
  const Article = /* @__PURE__ */ _export_sfc(_sfc_main$3, [["render", _sfc_render$2], ["__scopeId", "data-v-fcd93c5a"], ["__file", "D:/project/h5/news-app/components/article/article.vue"]]);
  const _sfc_main$2 = /* @__PURE__ */ vue.defineComponent({
    __name: "index",
    setup(__props, { expose: __expose }) {
      __expose();
      const articleData = vue.ref([]);
      const pageNum = vue.ref(1);
      const m = vue.ref(0);
      const reset = () => {
        pageNum.value = 1;
        articleData.value = [];
      };
      const getMsg = (page) => {
        m.value = 1;
        uni.request({
          url: `https://ku.qingnian8.com/dataApi/news/newslist.php?page=${page}&cid=49`,
          success(data) {
            if (data.data.length == 0)
              m.value = 2;
            else
              m.value = 0;
            articleData.value = articleData.value.concat(data.data);
          }
        });
      };
      onLoad(() => {
        reset();
        getMsg(pageNum.value);
      });
      onReachBottom(() => {
        pageNum.value++;
        getMsg(pageNum.value);
      });
      const __returned__ = { articleData, pageNum, m, reset, getMsg, Article };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  });
  function _sfc_render$1(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock(
      vue.Fragment,
      null,
      [
        vue.createVNode($setup["Article"], {
          status: "0",
          articleData: $setup.articleData
        }, null, 8, ["articleData"]),
        $setup.m == 1 ? (vue.openBlock(), vue.createElementBlock("view", { key: 0 }, "正在加载中")) : vue.createCommentVNode("v-if", true),
        $setup.m == 2 ? (vue.openBlock(), vue.createElementBlock("view", { key: 1 }, "已经到底了")) : vue.createCommentVNode("v-if", true)
      ],
      64
      /* STABLE_FRAGMENT */
    );
  }
  const PagesIndexIndex = /* @__PURE__ */ _export_sfc(_sfc_main$2, [["render", _sfc_render$1], ["__file", "D:/project/h5/news-app/pages/index/index.vue"]]);
  const _sfc_main$1 = /* @__PURE__ */ vue.defineComponent({
    __name: "articleDetail",
    setup(__props, { expose: __expose }) {
      __expose();
      const articleDetailData = vue.ref({});
      const getRouteData = (name) => {
        const page = getCurrentPages();
        const route = page[page.length - 1];
        return route.options ? route.options[name] : route.$page.options[name];
      };
      const ddate = vue.ref();
      const getDate = (time) => {
        let date;
        if (typeof time != "object" && typeof time == "string") {
          date = new Date(parseInt(time) * 1e3);
        } else if (time instanceof Date) {
          date = time;
        }
        let year = date.getFullYear();
        let month = date.getMonth() + 1;
        let day = date.getDay();
        let h = date.getHours();
        let m = date.getMinutes();
        let s = date.getSeconds();
        return year + "-" + month + "-" + day + " " + h + ":" + m + ":" + s;
      };
      const updateContent = (content) => {
        articleDetailData.value.content = content.replace(/\<img/gi, '<img style="width:100%;height:auto;"');
      };
      const getMsg = (cid, id) => {
        uni.showLoading({
          title: "加载中"
        });
        uni.request({
          url: `https://ku.qingnian8.com/dataApi/news/detail.php?cid=${cid}&id=${id}`,
          success: (data) => {
            articleDetailData.value = data.data;
            ddate.value = getDate(articleDetailData.value.posttime);
            updateContent(articleDetailData.value.content);
            uni.setNavigationBarTitle({
              title: articleDetailData.value.title
            });
            saveToHistory(articleDetailData.value);
            uni.hideLoading();
          }
        });
      };
      const saveToHistory = (val) => {
        let arr = uni.getStorageSync("history") || [];
        if (arr && arr.length != 0) {
          arr = arr.filter((item2) => {
            return item2.id != val.id;
          });
        }
        let item = {
          id: val.id,
          classid: val.classid,
          picurl: val.picurl,
          title: val.title,
          looktime: getDate(/* @__PURE__ */ new Date())
        };
        arr.unshift(item);
        uni.setStorageSync("history", arr);
      };
      onLoad(() => {
        getMsg(getRouteData("cid"), getRouteData("id"));
      });
      const __returned__ = { articleDetailData, getRouteData, ddate, getDate, updateContent, getMsg, saveToHistory };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  });
  function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock("view", { class: "dt-wrap" }, [
      vue.createElementVNode(
        "h2",
        null,
        vue.toDisplayString($setup.articleDetailData.title),
        1
        /* TEXT */
      ),
      vue.createElementVNode("view", { class: "dd" }, [
        vue.createElementVNode(
          "text",
          null,
          "编辑: " + vue.toDisplayString($setup.articleDetailData.author),
          1
          /* TEXT */
        ),
        vue.createElementVNode(
          "text",
          null,
          " 发布日期: " + vue.toDisplayString($setup.ddate),
          1
          /* TEXT */
        )
      ]),
      vue.createElementVNode("rich-text", {
        nodes: $setup.articleDetailData.content
      }, null, 8, ["nodes"])
    ]);
  }
  const PagesArticleDetailArticleDetail = /* @__PURE__ */ _export_sfc(_sfc_main$1, [["render", _sfc_render], ["__file", "D:/project/h5/news-app/pages/articleDetail/articleDetail.vue"]]);
  __definePage("pages/index/index", PagesIndexIndex);
  __definePage("pages/articleDetail/articleDetail", PagesArticleDetailArticleDetail);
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
  const App = /* @__PURE__ */ _export_sfc(_sfc_main, [["__file", "D:/project/h5/news-app/App.vue"]]);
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
