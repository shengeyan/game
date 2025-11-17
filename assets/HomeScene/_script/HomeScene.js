var _0x51beb;
var cc__extends = __extends;
var cc__decorate = __decorate;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.HomeScene = undefined;
var $9AudioManager = require("AudioManager");
var $9SysEvent = require("SysEvent");
var $9PopupManager = require("PopupManager");
var $9SceneManager = require("SceneManager");
var $9PlatformManager = require("PlatformManager");
var $9BaseScene = require("BaseScene");
var $9ActionUtils = require("ActionUtils");
var $9NodeUtils = require("NodeUtils");
var $9PlatformUtils = require("PlatformUtils");
var $9TimeUtils = require("TimeUtils");
var $9GameConfig = require("GameConfig");
var $9UIConfig = require("UIConfig");
var $9GameData = require("GameData");
var $9GameUser = require("GameUser");
var $9GameManager = require("GameManager");
var $9PreloadManager = require("PreloadManager");
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
cc__decorator.property;
var exp_HomeScene = function (p0) {
  function _ctor() {
    var _bkJ = null !== p0 && p0.apply(this, arguments) || this;
    _bkJ.btnSetting = null;
    _bkJ.btnStartGame = null;
    _bkJ.btnRank = null;
    _bkJ.btnCollect = null;
    _bkJ.btnFeedback = null;
    _bkJ.btnSidebar = null;
    _bkJ.levelLabel = null;
    return _bkJ;
  }
  cc__extends(_ctor, p0);
  _ctor.prototype.onLoad = function () {
    p0.prototype.onLoad.call(this);
  };
  _ctor.prototype.loadAfter = function () {
    p0.prototype.loadAfter.call(this);
    this.initNode();
    this.initPreload();
    this.initEvent();
    this.initBtn();
    this.initView();
    $9AudioManager.AudioManager.getInstance().playBGM($9GameConfig.AudioName.Bgm);
  };
  _ctor.prototype.initPreload = function () {
    $9PreloadManager.PreloadManager.getInstance().preloadHomeBundlePopup();
  };
  _ctor.prototype.initNode = function () {
    this.btnSetting = $9NodeUtils.NodeUtils.getChild("btnSetting", this.node);
    this.btnStartGame = $9NodeUtils.NodeUtils.getChild("btnStartGame", this.node);
    this.btnRank = $9NodeUtils.NodeUtils.getChild("btnRank", this.node);
    this.btnCollect = $9NodeUtils.NodeUtils.getChild('btnCollect', this.node);
    this.btnFeedback = $9NodeUtils.NodeUtils.getChild('btnFeedback', this.node);
    this.btnSidebar = $9NodeUtils.NodeUtils.getChild("btnSidebar", this.node);
    this.levelLabel = $9NodeUtils.NodeUtils.getChild('LevelFrame/label', this.node).getComponent(cc.Label);
    $9ActionUtils.ActionUtils.repeatScale(this.btnStartGame, 0.3, 1.08, 0.3, 1, 0);
  };
  _ctor.prototype.initEvent = function () {
    this.regisEvent($9SysEvent.SysEvent.EVENT_SYS_YK_APP_HIDE, this.onAppHide, this);
  };
  _ctor.prototype.onAppHide = function () {
    1 != $9GameUser.GameUser.getInstance().currentLevel && $9GameData.GameData.setSaveGameData($9GameData.GameData.saveGamePocketData, $9GameData.GameData.saveGameData);
  };
  _ctor.prototype.initBtn = function () {
    var _bYt = this;
    this.onClickForTouchEnd(this.btnSetting, function () {
      $9PopupManager.PopupManager.getInstance().showAtOnce({
        info: $9UIConfig.PopupConfig.SettingPopup
      });
    });
    this.onClickForTouchEnd(this.btnRank, function () {
      if ($9PlatformUtils.PlatformUtils.isTT()) {
        $9PlatformManager.PlatformManager.getInstance().createUserInfoButton(function () {});
        $9PlatformManager.PlatformManager.getInstance().showRankList();
      } else {
        $9PopupManager.PopupManager.getInstance().showAtOnce({
          info: $9UIConfig.PopupConfig.RankPopup
        });
      }
    });
    this.onClickForTouchEnd(this.btnCollect, function () {
      $9PopupManager.PopupManager.getInstance().showAtOnce({
        info: $9UIConfig.PopupConfig.CollectPopup
      });
      var _cok = $9NodeUtils.NodeUtils.getChild("red", _bYt.btnCollect);
      if (_cok) {
        _cok.active = false;
        $9GameUser.GameUser.getInstance().collectRed = false;
      }
    });
    this.onClickForTouchEnd(this.btnFeedback, function () {
      $9PopupManager.PopupManager.getInstance().showAtOnce({
        info: $9UIConfig.PopupConfig.FeedbackPopup
      });
    });
    this.onClickForTouchEnd(this.btnStartGame, function () {
      $9SceneManager.SceneManager.getInstance().loadScene($9UIConfig.SceneConfig.GameScene);
    });
    this.onClickForTouchEnd(this.btnSidebar, function () {
      if ($9PlatformUtils.PlatformUtils.isTT()) {
        $9PopupManager.PopupManager.getInstance().showAtOnce({
          info: $9UIConfig.PopupConfig.TTCollectionPopup
        });
      } else if ($9PlatformUtils.PlatformUtils.isKS()) {
        $9PopupManager.PopupManager.getInstance().showAtOnce({
          info: $9UIConfig.PopupConfig.KSCollectionPopup
        });
      } else {
        $9PlatformUtils.PlatformUtils.isWechat();
        $9PopupManager.PopupManager.getInstance().showAtOnce({
          info: $9UIConfig.PopupConfig.WXCollectionPopup
        });
      }
    });
  };
  _ctor.prototype.initView = function () {
    this.levelLabel.string = "第 " + $9GameUser.GameUser.getInstance().currentLevel + " 关";
  };
  _ctor.prototype.start = function () {
    p0.prototype.start.call(this);
    this.initCollectRed();
    this.initBtnSidebarRed();
  };
  _ctor.prototype.initCollectRed = function () {
    var _cSM = $9GameManager.GameManager.getInstance().checkCollection();
    var _cUl = $9NodeUtils.NodeUtils.getChild('red', this.btnCollect);
    _cUl && (_cUl.active = _cSM || $9GameUser.GameUser.getInstance().collectRed);
  };
  _ctor.prototype.initBtnSidebarRed = function () {
    this.btnSidebar.active = $9PlatformUtils.PlatformUtils.isTT() || $9PlatformUtils.PlatformUtils.isWebMobile() || $9PlatformUtils.PlatformUtils.isWechat() || $9PlatformUtils.PlatformUtils.isKS();
    var _dck = $9TimeUtils.TimeUtils.formatDate(new Date(), "yyyyMMdd");
    var _ddK = $9GameUser.GameUser.getInstance().sidebarCardRewardDate == _dck;
    this.btnSidebar.getChildByName("red").active = $9GameData.GameData.isLaunchFromTTSidebarCard && !_ddK;
  };
  return cc__decorate([ccp_ccclass], _ctor);
}($9BaseScene.BaseScene);
exports.HomeScene = exp_HomeScene;