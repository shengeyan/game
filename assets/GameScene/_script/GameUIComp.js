var _0x514fd;
var cc__extends = __extends;
var cc__decorate = __decorate;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.GameUIComp = undefined;
var $9EventManager = require("EventManager");
var $9PopupManager = require("PopupManager");
var $9BaseComponent = require("BaseComponent");
var $9NodeUtils = require("NodeUtils");
var $9UIConfig = require("UIConfig");
var $9GameEmun = require("GameEmun");
var $9GameUser = require("GameUser");
var $9GameEvent = require("GameEvent");
var $9GameScene = require("GameScene");
var $9PropComp = require("PropComp");
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
cc__decorator.property;
var exp_GameUIComp = function (p0) {
  function _ctor() {
    var _bbO = null !== p0 && p0.apply(this, arguments) || this;
    _bbO.topNode = null;
    _bbO.bottomNode = null;
    _bbO.btnShuffle = null;
    _bbO.btnUndo = null;
    _bbO.btnAddBottle = null;
    _bbO.btnSetting = null;
    _bbO.shuffleTipNode = null;
    _bbO.gameScene = null;
    return _bbO;
  }
  cc__extends(_ctor, p0);
  _ctor.prototype.onLoad = function () {
    p0.prototype.onLoad.call(this);
  };
  _ctor.prototype.loadAfter = function () {
    p0.prototype.loadAfter.call(this);
    this.initNode();
    this.initEvent();
    this.initBtn();
  };
  _ctor.prototype.initNode = function () {
    this.gameScene = this.node.parent.getComponent($9GameScene.GameScene);
    this.topNode = $9NodeUtils.NodeUtils.getChild("top", this.node);
    this.bottomNode = $9NodeUtils.NodeUtils.getChild('bottom', this.node);
    this.shuffleTipNode = $9NodeUtils.NodeUtils.getChild('shuffleTip', this.node);
    this.shuffleTipNode.active = false;
    this.btnShuffle = $9NodeUtils.NodeUtils.getChild('btnShuffle', this.bottomNode);
    this.btnUndo = $9NodeUtils.NodeUtils.getChild("btnUndo", this.bottomNode);
    this.btnAddBottle = $9NodeUtils.NodeUtils.getChild("btnAddBottle", this.bottomNode);
    this.btnSetting = $9NodeUtils.NodeUtils.getChild("btnSetting", this.topNode);
  };
  _ctor.prototype.initView = function () {
    $9NodeUtils.NodeUtils.getChild('level/label', this.topNode).getComponent(cc.Label).string = "第 " + $9GameUser.GameUser.getInstance().currentLevel.toString() + " 关";
    this.initPropBtn();
  };
  _ctor.prototype.initEvent = function () {};
  _ctor.prototype.initBtn = function () {
    var _bKk = this;
    this.onClickForTouchEnd(this.btnSetting, function () {
      _bKk.gameScene.getGameStatus() != $9GameEmun.GameStatus.PAUSE && 1 != _bKk.gameScene.isCheckingPack && $9PopupManager.PopupManager.getInstance().showAtOnce({
        info: $9UIConfig.PopupConfig.SettingPopup
      });
    });
    this.onClickForTouchEnd(this.shuffleTipNode.getChildByName("btnClose"), function () {
      $9EventManager.EventManager.getInstance().postEvent($9GameEvent.GameEvent.EVENT_GAME_SHUFFLE_WATER, false);
      _bKk.hideShuffleTip();
    });
  };
  _ctor.prototype.initPropBtn = function () {
    this.setBtnAddBottleGray(true);
    this.setBtnUndoGray(true);
    this.setBtnShuffleGray(false);
  };
  _ctor.prototype.setUIBtnVisible = function (p1) {
    this.btnShuffle.active = p1;
    this.btnUndo.active = p1;
    this.btnAddBottle.active = p1;
    this.btnSetting.opacity = p1 ? 255 : 0;
  };
  _ctor.prototype.setBtnAddBottleGray = function (p1) {
    this.btnAddBottle.getComponent($9PropComp.PropComp).setGray(p1);
  };
  _ctor.prototype.setBtnShuffleGray = function (p1) {
    this.btnShuffle.getComponent($9PropComp.PropComp).setGray(p1);
  };
  _ctor.prototype.setBtnUndoGray = function (p1) {
    this.btnUndo.getComponent($9PropComp.PropComp).setGray(p1);
  };
  _ctor.prototype.showShuffleTip = function () {
    this.shuffleTipNode.active = true;
  };
  _ctor.prototype.hideShuffleTip = function () {
    this.shuffleTipNode.active = false;
  };
  return cc__decorate([ccp_ccclass], _ctor);
}($9BaseComponent.BaseComponent);
exports.GameUIComp = exp_GameUIComp;