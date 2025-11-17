Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.SceneManager = undefined;
var $9EventManager = require("EventManager");
var $9SysEvent = require("SysEvent");
var $9PlatformManager = require("PlatformManager");
var $9ArrayUtils = require("ArrayUtils");
var $9Instance = require("Instance");
var $9BundleManager = require("BundleManager");
var exp_SceneManager = function () {
  function _ctor() {
    this._curSceneName = null;
    this._popNameList = [];
    this._curPopupInfo = null;
    this._isPopupShow = false;
    this.initEventListener();
  }
  _ctor.getInstance = function () {
    return $9Instance.Instance.get(_ctor);
  };
  _ctor.prototype.initEventListener = function () {
    $9EventManager.EventManager.getInstance().regisEvent($9SysEvent.SysEvent.EVENT_SYS_POPUP_SHOW, this.onPopupShow, this);
    $9EventManager.EventManager.getInstance().regisEvent($9SysEvent.SysEvent.EVENT_SYS_POPUP_CLOSE, this.onPopupClose, this);
  };
  _ctor.prototype.onPopupShow = function (p0) {
    if (p0) {
      this._popNameList.push(p0);
      this._curPopupInfo = p0;
      this._isPopupShow = true;
      cc.log("SceneManager 发送场景信息变化前 ===>>>>");
      $9EventManager.EventManager.getInstance().postEvent($9SysEvent.SysEvent.EVENT_SYS_SCENE_POPUP_CHANGE);
    } else {
      cc.error("SceneManager popupParams == null");
    }
  };
  _ctor.prototype.onPopupClose = function (p0) {
    cc.log("SceneManager popupInfo: ", JSON.stringify(p0));
    for (var _GT = 0; _GT < this._popNameList.length; _GT++) {
      if (p0.name == this._popNameList[_GT].name) {
        $9ArrayUtils.ArrayUtils.remove(this._popNameList, _GT);
        break;
      }
    }
    this._isPopupShow = false;
    $9EventManager.EventManager.getInstance().postEvent($9SysEvent.SysEvent.EVENT_SYS_SCENE_POPUP_CHANGE);
  };
  _ctor.prototype.getInfo = function () {
    return {
      curSceneName: this._curSceneName,
      popNameList: this._popNameList,
      curPopupInfo: this._curPopupInfo,
      isPopupShow: this._isPopupShow
    };
  };
  _ctor.prototype.changeScene = function (p0) {
    this._curSceneName = p0;
    this._popNameList = [];
    $9EventManager.EventManager.getInstance().postEvent($9SysEvent.SysEvent.EVENT_SYS_SCENE_CHANGE);
    $9PlatformManager.PlatformManager.getInstance().triggerGC();
  };
  _ctor.prototype.loadScene = function (p0, p1) {
    if (p0) {
      var _baA = p0.bundle;
      var _bbq = p0.name;
      if (_baA) {
        this.loadSceneByBundleName(_baA, _bbq, p1);
      } else {
        this.loadSceneByName(_bbq, p1);
      }
    } else {
      cc.error("SceneManager scene config == null");
    }
  };
  _ctor.prototype.loadSceneByName = function (p0, p1) {
    this.changeScene(p0);
    cc.director.preloadScene(p0, null, function (p2) {
      if (p2) {
        cc.error("SceneManager 加载场景失败,", p0, p2);
        p1 && p1(false);
      } else {
        cc.log("SceneManager loadScene: ", p0);
        cc.director.loadScene(p0);
        p1 && p1(true);
      }
    });
  };
  _ctor.prototype.loadSceneByBundleName = function (p0, p1, p2) {
    this.changeScene(p1);
    $9BundleManager.BundleManager.getInstance().loadBundleScene(p0, p1, function (p3) {
      if (p3) {
        cc.error("SceneManager 加载场景失败,", p1, p3);
        p2 && p2(false);
      } else {
        cc.log("SceneManager 加载包内场景成功: ", p0, p1);
        cc.director.loadScene(p1);
        p2 && p2(true);
      }
    });
  };
  return _ctor;
}();
exports.SceneManager = exp_SceneManager;