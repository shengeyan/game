var _0x6611de2;
var cc__extends = __extends;
var cc__decorate = __decorate;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.BaseScene = undefined;
var $9UIConfig = require("UIConfig");
var $9PopupManager = require("PopupManager");
var $9AdapterUtils = require("AdapterUtils");
var $9BaseComponent = require("BaseComponent");
var _0x3e64fe = cc._decorator.ccclass;
var exp_BaseScene = function (p0) {
  function _ctor() {
    return null !== p0 && p0.apply(this, arguments) || this;
  }
  cc__extends(_ctor, p0);
  _ctor.prototype.onLoad = function () {
    p0.prototype.onLoad.call(this);
    this.showClickView();
    $9AdapterUtils.AdapterUtils.adapterCanvas(this.node.getComponent(cc.Canvas));
  };
  _ctor.prototype.showClickView = function () {
    $9PopupManager.PopupManager.getInstance().showAtOnce({
      info: $9UIConfig.PopupConfig.ClickPopup,
      animTime: 0
    }, {
      isActiveOpen: true
    });
  };
  return cc__decorate([_0x3e64fe], _ctor);
}($9BaseComponent.BaseComponent);
exports.BaseScene = exp_BaseScene;