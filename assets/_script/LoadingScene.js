var _0x5913b;
var cc__extends = __extends;
var cc__decorate = __decorate;
var cc__awaiter = __awaiter;
var cc__generator = __generator;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.LoadingScene = undefined;
var $9GameConfig = require("GameConfig");
var $9UIConfig = require("UIConfig");
var $9GameData = require("GameData");
var $9GameUser = require("GameUser");
var $9ConfigManager = require("ConfigManager");
var $9GameManager = require("GameManager");
var $9PreloadManager = require("PreloadManager");
var $9ServerManager = require("ServerManager");
var $9SceneManager = require("SceneManager");
var $9ADAbilityManager = require("ADAbilityManager");
var $9PlatformConfig = require("PlatformConfig");
var $9PlatformManager = require("PlatformManager");
var $9AdapterUtils = require("AdapterUtils");
var $9BundleUtils = require("BundleUtils");
var $9NodeUtils = require("NodeUtils");
var $9PlatformUtils = require("PlatformUtils");
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
var ccp_property = cc__decorator.property;
var exp_LoadingScene = function (p0) {
  function _ctor() {
    var _cNA = null !== p0 && p0.apply(this, arguments) || this;
    _cNA.copyright = null;
    _cNA.version = null;
    _cNA.stayTime = 1.5;
    _cNA._isResUtilsLoad = false;
    _cNA._loadingFinish = false;
    _cNA._loadConfigFinish = false;
    _cNA._loadPreloadPrefabFinish = false;
    _cNA._pauseUpdate = false;
    _cNA.progressNode = null;
    _cNA.progressNodeSize = null;
    _cNA.progressBar = null;
    _cNA.progress = null;
    return _cNA;
  }
  cc__extends(_ctor, p0);
  _ctor.prototype.onLoad = function () {
    cc.internal.inputManager._maxTouches = 1;
    $9PlatformManager.PlatformManager.getInstance().init();
    $9ADAbilityManager.ADAbilityManager.getInstance().init();
    this.initCopyright();
    console.log("version: " + $9GameConfig.GameConfig.version + "  lastVersion: " + $9GameUser.GameUser.getInstance().lastVersion);
    if ($9GameConfig.GameConfig.version != $9GameUser.GameUser.getInstance().lastVersion || $9PlatformUtils.PlatformUtils.isWechat()) {
      $9GameUser.GameUser.getInstance().lastVersion = $9GameConfig.GameConfig.version;
      console.log("clearCache >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>");
      cc.assetManager.cacheManager && cc.assetManager.cacheManager.clearCache();
    }
    this.version && (this.version.string = $9GameConfig.GameConfig.version);
    this.initNode();
    this.initConfig();
    this.loadPrefab();
    $9AdapterUtils.AdapterUtils.adapterCanvas(this.node.getComponent(cc.Canvas));
  };
  _ctor.prototype.initCopyright = function () {
    if ($9PlatformUtils.PlatformUtils.isKS()) {
      this.copyright && (this.copyright.active = true);
      var _duX = $9GameConfig.GameConfig.platformConfig[$9PlatformConfig.PlatformType.KSMiniGame];
      var _dwP = $9NodeUtils.NodeUtils.getChild("text2", this.copyright);
      _duX && _duX.regNum && _dwP && (_dwP.getComponent(cc.Label).string = "登记号: " + _duX.regNum);
    }
  };
  _ctor.prototype.initNode = function () {
    this.progressNode = $9NodeUtils.NodeUtils.getChild("progressNode", this.node);
    this.progressNodeSize = this.progressNode.getContentSize();
    this.progressBar = this.progressNode.getComponent(cc.ProgressBar);
    this.progress = this.progressNode.getChildByName("progress").getComponent(cc.Label);
  };
  _ctor.prototype.loadDependentBundle = function () {
    var _dJm = this;
    $9ConfigManager.ConfigManager.getInstance().loadConf(function () {
      _dJm._isResUtilsLoad = true;
    });
  };
  _ctor.prototype.loadPrefab = function () {
    return cc__awaiter(this, undefined, undefined, function () {
      return cc__generator(this, function (p1) {
        switch (p1.label) {
          case 0:
            return [4, $9BundleUtils.BundleUtils.loadBundleSync($9UIConfig.BundleName.Res)];
          case 1:
            p1.sent();
            return [4, $9GameManager.GameManager.getInstance().init()];
          case 2:
            p1.sent();
            this._loadPreloadPrefabFinish = true;
            $9PreloadManager.PreloadManager.getInstance().preloadScene($9UIConfig.SceneConfig.GameScene);
            $9PreloadManager.PreloadManager.getInstance().preloadScene($9UIConfig.SceneConfig.HomeScene);
            $9BundleUtils.BundleUtils.loadBundleSync($9UIConfig.BundleName.Collect);
            $9PreloadManager.PreloadManager.getInstance().preloadGameBundlePopup();
            return [2];
        }
      });
    });
  };
  _ctor.prototype.start = function () {
    $9GameData.GameData.resetTodayDate();
    this.showProgressAnimation();
    this.initTT();
  };
  _ctor.prototype.initTT = function () {
    if ($9PlatformUtils.PlatformUtils.isTT()) {
      var _ejF = window.tt;
      $9GameData.GameData.isFeedGameComeIn && _ejF && _ejF.reportScene && _ejF.reportScene({
        sceneId: 7001,
        costTime: cc.director.getTotalTime(),
        success(p1) {
          console.log("tt.reportScene success:", p1);
        },
        fail(p1) {
          console.log("tt.reportScene fail:", p1);
        }
      });
    }
  };
  _ctor.prototype.initConfig = function () {
    var _etl = this;
    $9ServerManager.ServerManager.getInstance().loadConfig(function () {
      _etl.loadDependentBundle();
      _etl._loadConfigFinish = true;
    });
  };
  _ctor.prototype.showProgressAnimation = function () {
    var _eym = this;
    this.progressBar.progress = 0;
    cc.tween(this.progressBar).to(1, {
      progress: .95
    }).call(function () {
      _eym._loadingFinish = true;
    }).start();
  };
  _ctor.prototype.enterScene = function () {
    $9SceneManager.SceneManager.getInstance().loadScene($9UIConfig.SceneConfig.GameScene);
  };
  _ctor.prototype.update = function (p1) {
    this.stayTime -= p1;
    if (this.stayTime <= 0 && !this._pauseUpdate && this._loadingFinish && this._isResUtilsLoad && this._loadConfigFinish && this._loadPreloadPrefabFinish) {
      this._pauseUpdate = true;
      this.progressBar.progress = 1;
      this.enterScene();
    }
    this.updateProgress();
  };
  _ctor.prototype.updateProgress = function () {
    this.progress.string = (100 * this.progressBar.progress).toFixed(0) + "%";
  };
  cc__decorate([ccp_property({
    type: cc.Node
  })], _ctor.prototype, "copyright", undefined);
  cc__decorate([ccp_property({
    type: cc.Label
  })], _ctor.prototype, "version", undefined);
  return cc__decorate([ccp_ccclass], _ctor);
}(cc.Component);
exports.LoadingScene = exp_LoadingScene;