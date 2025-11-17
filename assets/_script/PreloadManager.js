Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.PreloadManager = undefined;
var $9BundleManager = require("BundleManager");
var $9PrefabPreloaderManager = require("PrefabPreloaderManager");
var $9Instance = require("Instance");
var $9PlatformUtils = require("PlatformUtils");
var $9UIConfig = require("UIConfig");
var $9GameUser = require("GameUser");
var exp_PreloadManager = function () {
  function _ctor() {}
  _ctor.getInstance = function () {
    return $9Instance.Instance.get(_ctor);
  };
  _ctor.prototype.preloadScene = function (p0) {
    if (p0) {
      $9BundleManager.BundleManager.getInstance().preloadBundleScene(p0.bundle, p0.name);
    } else {
      cc.error("PreloadManager sceneParams == null");
    }
  };
  _ctor.prototype.preloadGameBundlePopup = function () {
    var _ue = [$9UIConfig.PopupConfig.SuccessPopup, $9UIConfig.PopupConfig.SettingPopup, $9UIConfig.PopupConfig.GetCollectPopup];
    $9GameUser.GameUser.getInstance().currentLevel < 7 && _ue.push($9UIConfig.PopupConfig.NewPlayPopup);
    for (var _yV = 0; _yV < _ue.length; _yV++) {
      var _Ap = _ue[_yV];
      $9PrefabPreloaderManager.PrefabPreloaderManager.getInstance().preloadAtBundle(_Ap.bundleName, _Ap.path);
    }
  };
  _ctor.prototype.preloadHomeBundlePopup = function () {
    var _EN = [$9UIConfig.PopupConfig.RankPopup, $9UIConfig.PopupConfig.CollectPopup, $9UIConfig.PopupConfig.FeedbackPopup];
    if ($9PlatformUtils.PlatformUtils.isWechat()) {
      _EN.push($9UIConfig.PopupConfig.WXCollectionPopup);
    } else if ($9PlatformUtils.PlatformUtils.isTT()) {
      _EN.push($9UIConfig.PopupConfig.TTCollectionPopup);
    } else {
      $9PlatformUtils.PlatformUtils.isKS() && _EN.push($9UIConfig.PopupConfig.KSCollectionPopup);
    }
    for (var _Of = 0; _Of < _EN.length; _Of++) {
      var _Pz = _EN[_Of];
      $9PrefabPreloaderManager.PrefabPreloaderManager.getInstance().preloadAtBundle(_Pz.bundleName, _Pz.path);
    }
  };
  return _ctor;
}();
exports.PreloadManager = exp_PreloadManager;