var _0x23a5b;
var cc__extends = __extends;
var cc__decorate = __decorate;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.GuideComp = undefined;
var $9BaseComponent = require("BaseComponent");
var $9NodeUtils = require("NodeUtils");
var $9Constant = require("Constant");
var $9GameEvent = require("GameEvent");
var $9GameScene = require("GameScene");
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
cc__decorator.property;
var exp_GuideComp = function (p0) {
  function _ctor() {
    var _VE = null !== p0 && p0.apply(this, arguments) || this;
    _VE.maskNode = null;
    _VE.fingerNode = null;
    _VE.dialogueNode = null;
    _VE.gameSceneComp = null;
    _VE.stepConf = [{
      cupId: 1,
      tip: "点击瓶子"
    }, {
      cupId: 0,
      tip: "点击倒水"
    }, {
      tip: "装满的瓶子会收集到奶茶杯里",
      autoPlay: 3
    }, {
      tip: '只有相同颜色的水可以倒入融合',
      autoPlay: 2
    }, {
      tip: "所有奶茶制作完成即可通关",
      autoPlay: 2
    }];
    _VE.stepIndex = 0;
    _VE.stepData = null;
    _VE.isGuide = false;
    return _VE;
  }
  cc__extends(_ctor, p0);
  _ctor.prototype.onLoad = function () {
    p0.prototype.onLoad.call(this);
  };
  _ctor.prototype.initData = function (p1) {
    this.isGuide = 1 == p1;
    !this.isGuide && this.endGuide();
  };
  _ctor.prototype.loadAfter = function () {
    p0.prototype.loadAfter.call(this);
    this.initNode();
    this.initEvent();
    this.initBtn();
  };
  _ctor.prototype.initNode = function () {
    this.gameSceneComp = this.node.parent.getComponent($9GameScene.GameScene);
    this.maskNode = $9NodeUtils.NodeUtils.getChild("mask", this.node);
    this.fingerNode = $9NodeUtils.NodeUtils.getChild("finger", this.maskNode);
    this.dialogueNode = $9NodeUtils.NodeUtils.getChild("dialogue", this.node);
  };
  _ctor.prototype.initEvent = function () {
    this.regisEvent($9GameEvent.GameEvent.EVENT_GAME_CLICK_BOTTLE, this.onClickBottle, this);
  };
  _ctor.prototype.initBtn = function () {};
  _ctor.prototype.onClickBottle = function () {
    if (this.stepIndex <= 1) {
      console.log("startGuide:", this.stepIndex);
      this.continueGuide();
    }
  };
  _ctor.prototype.continueGuide = function () {
    this.stepIndex++;
    this.stepData = null;
    if (this.stepIndex > this.stepConf.length - 1) {
      this.endGuide();
    } else {
      this.startGuide();
    }
  };
  _ctor.prototype.startGuide = function () {
    var _bLg = this;
    if (this.isGuide && !(this.stepIndex > this.stepConf.length - 1)) {
      this.node.active = true;
      var _bNN = this.stepConf[this.stepIndex];
      this.stepData = _bNN;
      var _bPz = false;
      if (undefined !== _bNN.cupId) {
        var _bQZ = this.gameSceneComp.getCupNode(_bNN.cupId);
        if (_bQZ) {
          _bPz = true;
          this.maskNode.setContentSize(_bQZ.getContentSize());
          var _bUU = $9NodeUtils.NodeUtils.getTargetLocalPosAtNode(_bQZ, this.node);
          cc.tween(this.maskNode).to(0.2, {
            position: cc.v3(_bUU.x, _bUU.y - $9Constant.Constant.Half_BottleHeight, 0)
          }, {
            easing: "sineOut"
          }).start();
        }
      }
      this.maskNode.active = _bPz;
      this.dialogueNode.getComponentInChildren(cc.Label).string = _bNN.tip;
      this.dialogueNode.scale = 0;
      cc.tween(this.dialogueNode).to(0.2, {
        scale: 1
      }, {
        easing: "sineOut"
      }).start();
      _bNN.autoPlay && this.scheduleOnce(function () {
        _bLg.continueGuide();
      }, _bNN.autoPlay);
    }
  };
  _ctor.prototype.endGuide = function () {
    this.stepIndex = 0;
    this.stepData = null;
    this.isGuide = false;
    this.node.active = false;
  };
  return cc__decorate([ccp_ccclass], _ctor);
}($9BaseComponent.BaseComponent);
exports.GuideComp = exp_GuideComp;