var _0x2399dc;
var _0x87bb3a;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.SceneConfig = exports.PopupConfig = exports.PrefabConfig = exports.UIzIndex = exports.BundleName = undefined;
(function (p0) {
  p0.Resources = "resources";
  p0.Res = "Res";
  p0.GameJson = "GameJson";
  p0.Collect = "Collect";
  p0.ClickPopup = "ClickPopup";
  p0.WXCollectionPopup = "WXCollectionPopup";
  p0.KSCollectionPopup = "KSCollectionPopup";
  p0.TTCollectionPopup = "TTCollectionPopup";
  p0.SettingPopup = "SettingPopup";
  p0.SuccessPopup = "SuccessPopup";
  p0.NewPlayPopup = "NewPlayPopup";
  p0.RankPopup = "RankPopup";
  p0.CollectPopup = "CollectPopup";
  p0.GetCollectPopup = "GetCollectPopup";
  p0.RecoverHeartPopup = "RecoverHeartPopup";
  p0.FeedbackPopup = "FeedbackPopup";
})(_0x2399dc = exports.BundleName || (exports.BundleName = {}));
(function (p0) {
  p0[p0.CommonPage = 20] = "CommonPage";
  p0[p0.MidPage = 21] = "MidPage";
  p0[p0.HeightPage = 22] = "HeightPage";
  p0[p0.ConfirmPage = 23] = "ConfirmPage";
  p0[p0.TransitionPage = 50] = "TransitionPage";
  p0[p0.CommentPage = 51] = "CommentPage";
  p0[p0.PopupAbove = 52] = "PopupAbove";
  p0[p0.ClickPage = 60] = "ClickPage";
})(_0x87bb3a = exports.UIzIndex || (exports.UIzIndex = {}));
exports.PrefabConfig = function () {};
var exp_PopupConfig = function () {
  function _ctor() {}
  _ctor.ClickPopup = {
    path: "Prefab/ClickPopup",
    name: "ClickPopup",
    zIndex: _0x87bb3a.ClickPage,
    bundleName: _0x2399dc.ClickPopup,
    desc: "点击效果"
  };
  _ctor.WXCollectionPopup = {
    path: "Prefab/WXCollectionPopup",
    name: "WXCollectionPopup",
    zIndex: _0x87bb3a.CommentPage,
    bundleName: _0x2399dc.WXCollectionPopup,
    desc: "微信收藏界面"
  };
  _ctor.KSCollectionPopup = {
    path: "Prefab/KSCollectionPopup",
    name: "KSCollectionPopup",
    zIndex: _0x87bb3a.CommentPage,
    bundleName: _0x2399dc.KSCollectionPopup,
    desc: "快手侧边栏"
  };
  _ctor.TTCollectionPopup = {
    path: "Prefab/TTCollectionPopup",
    name: "TTCollectionPopup",
    zIndex: _0x87bb3a.CommentPage,
    bundleName: _0x2399dc.TTCollectionPopup,
    desc: "抖音侧边栏"
  };
  _ctor.SettingPopup = {
    path: "Prefab/SettingPopup",
    name: "SettingPopup",
    zIndex: _0x87bb3a.CommentPage,
    bundleName: _0x2399dc.SettingPopup,
    desc: "设置界面"
  };
  _ctor.SuccessPopup = {
    path: "Prefab/SuccessPopup",
    name: "SuccessPopup",
    zIndex: _0x87bb3a.CommentPage,
    bundleName: _0x2399dc.SuccessPopup,
    desc: "胜利弹窗"
  };
  _ctor.NewPlayPopup = {
    path: "Prefab/NewPlayPopup",
    name: "NewPlayPopup",
    zIndex: _0x87bb3a.PopupAbove,
    bundleName: _0x2399dc.NewPlayPopup,
    desc: "新玩法解锁弹窗"
  };
  _ctor.RankPopup = {
    path: "Prefab/RankPopup",
    name: "RankPopup",
    zIndex: _0x87bb3a.CommentPage,
    bundleName: _0x2399dc.RankPopup,
    desc: "排行榜弹窗"
  };
  _ctor.CollectPopup = {
    path: "Prefab/CollectPopup",
    name: "CollectPopup",
    zIndex: _0x87bb3a.CommentPage,
    bundleName: _0x2399dc.CollectPopup,
    desc: "收藏界面"
  };
  _ctor.GetCollectPopup = {
    path: "Prefab/GetCollectPopup",
    name: "GetCollectPopup",
    zIndex: _0x87bb3a.PopupAbove,
    bundleName: _0x2399dc.GetCollectPopup,
    desc: "获得收藏弹窗"
  };
  _ctor.RecoverHeartPopup = {
    path: "Prefab/RecoverHeartPopup",
    name: "RecoverHeartPopup",
    zIndex: _0x87bb3a.CommentPage,
    bundleName: _0x2399dc.RecoverHeartPopup,
    desc: "恢复体力弹窗"
  };
  _ctor.GetHeartPopup = {
    path: "Prefab/GetHeartPopup",
    name: "GetHeartPopup",
    zIndex: _0x87bb3a.PopupAbove,
    bundleName: _0x2399dc.RecoverHeartPopup,
    desc: "获得体力弹窗"
  };
  _ctor.DailyHeartPopup = {
    path: "Prefab/DailyHeartPopup",
    name: "DailyHeartPopup",
    zIndex: _0x87bb3a.PopupAbove,
    bundleName: _0x2399dc.RecoverHeartPopup,
    desc: "每日体力弹窗"
  };
  _ctor.FeedbackPopup = {
    path: "Prefab/FeedbackPopup",
    name: "FeedbackPopup",
    zIndex: _0x87bb3a.CommentPage,
    bundleName: _0x2399dc.FeedbackPopup,
    desc: "意见反馈弹窗"
  };
  return _ctor;
}();
exports.PopupConfig = exp_PopupConfig;
var exp_SceneConfig = function () {
  function _0x5d4231() {}
  _0x5d4231.LoadingScene = {
    bundle: "LoadingScene",
    name: "LoadingScene"
  };
  _0x5d4231.HomeScene = {
    bundle: "HomeScene",
    name: "HomeScene"
  };
  _0x5d4231.GameScene = {
    bundle: "GameScene",
    name: "GameScene"
  };
  return _0x5d4231;
}();
exports.SceneConfig = exp_SceneConfig;