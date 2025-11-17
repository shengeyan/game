var _0x2d2d;
var cc__extends = __extends;
var cc__decorate = __decorate;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.SettingPopup = undefined;
var $9AudioManager = require("AudioManager");
var $9EventManager = require("EventManager");
var $9PopupManager = require("PopupManager");
var $9SceneManager = require("SceneManager");
var $9PlatformManager = require("PlatformManager");
var $9BasePopup = require("BasePopup");
var $9NodeUtils = require("NodeUtils");
var $9GameConfig = require("GameConfig");
var $9UIConfig = require("UIConfig");
var $9GameData = require("GameData");
var $9GameUser = require("GameUser");
var $9GameEvent = require("GameEvent");
var $9GameManager = require("GameManager");
var $9HeartItem = require("HeartItem");
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
cc__decorator.property;
var exp_SettingPopup = function (p0) {
  function _ctor() {
    var _biG = null !== p0 && p0.apply(this, arguments) || this;
    _biG.btnMusic = null;
    _biG.btnSound = null;
    _biG.btnVibration = null;
    _biG.btnHome = null;
    _biG.btnContinue = null;
    _biG.btnClose = null;
    _biG.btnRestart = null;
    _biG.HeartItem = null;
    _biG.gmNode = null;
    _biG.infoNode = null;
    _biG.uuidLabel = null;
    _biG.versionLabel = null;
    return _biG;
  }
  cc__extends(_ctor, p0);
  _ctor.prototype.loadAfter = function () {
    p0.prototype.loadAfter.call(this);
    this.initNode();
    this.initBtn();
  };
  _ctor.prototype.initNode = function () {
    this.btnMusic = $9NodeUtils.NodeUtils.getChild('content/musicNode', this.node);
    this.btnSound = $9NodeUtils.NodeUtils.getChild("content/soundNode", this.node);
    this.btnVibration = $9NodeUtils.NodeUtils.getChild("content/vibrationNode", this.node);
    this.btnHome = $9NodeUtils.NodeUtils.getChild("content/btnHome", this.node);
    this.btnContinue = $9NodeUtils.NodeUtils.getChild('content/btnContinue', this.node);
    this.btnClose = $9NodeUtils.NodeUtils.getChild('content/btnClose', this.node);
    this.btnRestart = $9NodeUtils.NodeUtils.getChild('content/btnRestart', this.node);
    this.HeartItem = $9NodeUtils.NodeUtils.getChild("HeartItem", this.node);
    this.gmNode = $9NodeUtils.NodeUtils.getChild('gm', this.node);
    this.infoNode = $9NodeUtils.NodeUtils.getChild('content/info', this.node);
    this.uuidLabel = $9NodeUtils.NodeUtils.getChild('uuid', this.infoNode).getComponent(cc.Label);
    this.versionLabel = $9NodeUtils.NodeUtils.getChild("version", this.infoNode).getComponent(cc.Label);
    this.countShowNode();
    var _bRB = $9SceneManager.SceneManager.getInstance().getInfo().curSceneName == $9UIConfig.SceneConfig.GameScene.name;
    this.btnHome.active = _bRB;
    this.btnContinue.active = _bRB;
    this.btnRestart.active = _bRB;
    this.HeartItem.active = _bRB;
    this.btnClose.active = !_bRB;
    this.infoNode.active = !_bRB;
    this.gmNode.active = _bRB;
    this.initInfo();
  };
  _ctor.prototype.initInfo = function () {
    this.uuidLabel.string = $9GameUser.GameUser.getInstance().openid;
    this.versionLabel.string = $9GameConfig.GameConfig.version;
  };
  _ctor.prototype.initBtn = function () {
    var _ceB = this;
    this.onClickForTouchEnd(this.btnMusic, function () {
      _ceB.onClickMusic();
    });
    this.onClickForTouchEnd(this.btnSound, function () {
      _ceB.onClickSound();
    });
    this.onClickForTouchEnd(this.btnVibration, function () {
      _ceB.onClickVibration();
    });
    this.onClickForTouchEnd(this.btnHome, function () {
      $9GameManager.GameManager.getInstance().reportGamePass("exit");
      $9SceneManager.SceneManager.getInstance().loadScene($9UIConfig.SceneConfig.HomeScene);
    });
    this.onClickForTouchEnd(this.btnClose, function () {
      _ceB.hide();
    });
    this.onClickForTouchEnd(this.btnContinue, function () {
      _ceB.hide();
    });
    this.onClickForTouchEnd(this.btnRestart, function () {
      if ($9GameUser.GameUser.getInstance().heart > 0) {
        $9GameData.GameData.useHeart();
        $9EventManager.EventManager.getInstance().postEvent($9GameEvent.GameEvent.EVENT_GAME_RESTART);
        _ceB.HeartItem.getComponent($9HeartItem.HeartItem).playDownAction(function () {
          _ceB.hide();
        });
        _ceB.btnRestart.targetOff(_ceB.btnRestart);
      } else {
        $9PopupManager.PopupManager.getInstance().showAtOnce({
          info: $9UIConfig.PopupConfig.RecoverHeartPopup
        });
        _ceB.hide();
      }
    });
    this.onClickForTouchEnd(this.uuidLabel.node, function () {
      $9PlatformManager.PlatformManager.getInstance().setClipboardData(_ceB.uuidLabel.string);
    });
  };
  _ctor.prototype.countShowNode = function () {
    var _cKm = $9GameUser.GameUser.getInstance().bgm;
    var _cLu = $9GameUser.GameUser.getInstance().audio;
    var _cME = $9GameUser.GameUser.getInstance().vibration;
    this.setBtnStatus(this.btnMusic, _cKm);
    this.setBtnStatus(this.btnSound, _cLu);
    this.setBtnStatus(this.btnVibration, _cME);
  };
  _ctor.prototype.onClickSound = function () {
    $9GameUser.GameUser.getInstance().audio = !$9GameUser.GameUser.getInstance().audio;
    var _cTL = $9GameUser.GameUser.getInstance().audio;
    this.setBtnStatus(this.btnSound, _cTL);
  };
  _ctor.prototype.onClickMusic = function () {
    $9GameUser.GameUser.getInstance().bgm = !$9GameUser.GameUser.getInstance().bgm;
    var _cYI = $9GameUser.GameUser.getInstance().bgm;
    if (_cYI) {
      $9AudioManager.AudioManager.getInstance().resumeMusic();
    } else {
      $9AudioManager.AudioManager.getInstance().pauseMusic();
    }
    this.setBtnStatus(this.btnMusic, _cYI);
  };
  _ctor.prototype.onClickVibration = function () {
    $9GameUser.GameUser.getInstance().vibration = !$9GameUser.GameUser.getInstance().vibration;
    var _dhc = $9GameUser.GameUser.getInstance().vibration;
    this.setBtnStatus(this.btnVibration, _dhc);
  };
  _ctor.prototype.setBtnStatus = function (p1, p2) {
    p1.getChildByName("btn").x = p2 ? 170 : 60;
    p1.getChildByName("open").active = p2;
    p1.getChildByName("close").active = !p2;
  };
  return cc__decorate([ccp_ccclass], _ctor);
}($9BasePopup.BasePopup);
exports.SettingPopup = exp_SettingPopup;