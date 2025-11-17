var _0x1575da2;
var cc__extends = __extends;
var cc__decorate = __decorate;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.GameGMComp = undefined;
var $9BaseComponent = require("BaseComponent");
var $9NodeUtils = require("NodeUtils");
var $9GameConfig = require("GameConfig");
var $9GameUser = require("GameUser");
var $9GameScene = require("GameScene");
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
cc__decorator.property;
var exp_GameGMComp = function (p0) {
  function _ctor() {
    var _VR = null !== p0 && p0.apply(this, arguments) || this;
    _VR.btnStart = null;
    _VR.btnNext = null;
    _VR.btnSuccess = null;
    _VR.btnGameUIHide = null;
    _VR.btnGameUIShow = null;
    _VR.levelEditBox = null;
    _VR.gameSceneComp = null;
    return _VR;
  }
  cc__extends(_ctor, p0);
  _ctor.prototype.onLoad = function () {
    p0.prototype.onLoad.call(this);
    this.node.active = $9GameConfig.GameConfig.gmStatus;
  };
  _ctor.prototype.loadAfter = function () {
    p0.prototype.loadAfter.call(this);
    this.initNode();
    this.initEvent();
    this.initBtn();
  };
  _ctor.prototype.initNode = function () {
    this.gameSceneComp = cc.director.getScene().getChildByName("Canvas").getComponent($9GameScene.GameScene);
    var _bmZ = $9NodeUtils.NodeUtils.getChild("layoutNode", this.node);
    this.btnStart = $9NodeUtils.NodeUtils.getChild("btnStart", _bmZ);
    this.btnNext = $9NodeUtils.NodeUtils.getChild("btnNext", _bmZ);
    this.btnSuccess = $9NodeUtils.NodeUtils.getChild('btnSuccess', _bmZ);
    this.btnGameUIHide = $9NodeUtils.NodeUtils.getChild("btnGameUIHide", _bmZ);
    this.btnGameUIShow = $9NodeUtils.NodeUtils.getChild("btnGameUIShow", _bmZ);
    this.levelEditBox = $9NodeUtils.NodeUtils.getChild("levelEditBox", _bmZ).getComponent(cc.EditBox);
    this.levelEditBox.node.on("editing-did-ended", this.onLevelEditBoxEnd, this);
  };
  _ctor.prototype.initEvent = function () {};
  _ctor.prototype.initBtn = function () {
    var _bBS = this;
    this.onClickForTouchEnd(this.btnStart, function () {
      _bBS.gameSceneComp && _bBS.gameSceneComp.restart();
    });
    this.onClickForTouchEnd(this.btnNext, function () {
      if (_bBS.gameSceneComp) {
        $9GameUser.GameUser.getInstance().currentLevel++;
        _bBS.gameSceneComp.nextLevel();
      }
    });
    this.onClickForTouchEnd(this.btnGameUIHide, function () {
      _bBS.gameSceneComp && _bBS.gameSceneComp.uiNodeComp.setUIBtnVisible(false);
    });
    this.onClickForTouchEnd(this.btnGameUIShow, function () {
      _bBS.gameSceneComp && _bBS.gameSceneComp.uiNodeComp.setUIBtnVisible(true);
    });
    this.onClickForTouchEnd(this.btnSuccess, function () {
      _bBS.gameSceneComp && _bBS.gameSceneComp.gameSuccess();
    });
  };
  _ctor.prototype.onLevelEditBoxEnd = function () {
    var _bTR = parseInt(this.levelEditBox.string);
    _bTR && ($9GameUser.GameUser.getInstance().currentLevel = _bTR);
  };
  return cc__decorate([ccp_ccclass], _ctor);
}($9BaseComponent.BaseComponent);
exports.GameGMComp = exp_GameGMComp;