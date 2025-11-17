var _0x39690c2;
var cc__extends = __extends;
var cc__decorate = __decorate;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.SuccessPopup = undefined;
var $9AudioManager = require("AudioManager");
var $9EventManager = require("EventManager");
var $9SceneManager = require("SceneManager");
var $9PlatformManager = require("PlatformManager");
var $9BasePopup = require("BasePopup");
var $9ActionUtils = require("ActionUtils");
var $9NodeUtils = require("NodeUtils");
var $9GameConfig = require("GameConfig");
var $9UIConfig = require("UIConfig");
var $9GameEvent = require("GameEvent");
var $9GameManager = require("GameManager");
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
cc__decorator.property;
var exp_SuccessPopup = function (p0) {
  function _ctor() {
    var _beZ = null !== p0 && p0.apply(this, arguments) || this;
    _beZ.topNode = null;
    _beZ.btnNext = null;
    _beZ.RankUpItem = null;
    _beZ.btnHome = null;
    _beZ.btnShare = null;
    return _beZ;
  }
  cc__extends(_ctor, p0);
  _ctor.prototype.loadAfter = function () {
    p0.prototype.loadAfter.call(this);
    this.initNode();
    this.initEvent();
    this.initBtn();
    $9AudioManager.AudioManager.getInstance().playSound($9GameConfig.AudioName.Win);
  };
  _ctor.prototype.initNode = function () {
    this.topNode = $9NodeUtils.NodeUtils.getChild("content/top", this.node);
    this.btnNext = $9NodeUtils.NodeUtils.getChild("content/btnNext", this.node);
    this.btnHome = $9NodeUtils.NodeUtils.getChild('content/btnHome', this.node);
    this.btnShare = $9NodeUtils.NodeUtils.getChild('content/btnShare', this.node);
    this.RankUpItem = $9NodeUtils.NodeUtils.getChild('content/RankUpItem', this.node);
  };
  _ctor.prototype.initEvent = function () {};
  _ctor.prototype.initBtn = function () {
    var _bAQ = this;
    this.onClickForTouchEnd(this.btnNext, function () {
      _bAQ.hide();
      $9EventManager.EventManager.getInstance().postEvent($9GameEvent.GameEvent.EVENT_GAME_NEXT_LEVEL);
    });
    this.onClickForTouchEnd(this.btnHome, function () {
      _bAQ.hide();
      $9SceneManager.SceneManager.getInstance().loadScene($9UIConfig.SceneConfig.HomeScene);
    });
    this.onClickForTouchEnd(this.btnShare, function () {
      $9PlatformManager.PlatformManager.getInstance().shareAppMessageByReward(function () {
        $9GameManager.GameManager.getInstance().reportGameShare("success_popup");
      });
    });
  };
  _ctor.prototype.startAfter = function () {
    p0.prototype.startAfter.call(this);
    this.runAction();
  };
  _ctor.prototype.runAction = function () {
    var _bQX = [this.topNode, this.RankUpItem, this.btnHome, this.btnNext, this.btnShare];
    var _bSR = $9NodeUtils.NodeUtils.getChild("content/blockInput", this.node);
    $9ActionUtils.ActionUtils.popupsAction(_bQX, _bSR);
  };
  return cc__decorate([ccp_ccclass], _ctor);
}($9BasePopup.BasePopup);
exports.SuccessPopup = exp_SuccessPopup;