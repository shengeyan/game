var _0x5347a;
var cc__extends = __extends;
var cc__decorate = __decorate;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.BasePrefab = undefined;
var $9BaseComponent = require("BaseComponent");
var $9PrefabManager = require("PrefabManager");
var _0x55c002 = cc._decorator.ccclass;
var exp_BasePrefab = function (p0) {
  function _ctor() {
    return null !== p0 && p0.apply(this, arguments) || this;
  }
  cc__extends(_ctor, p0);
  _ctor.prototype.initialize = function () {};
  _ctor.prototype.onLoad = function () {
    p0.prototype.onLoad.call(this);
  };
  _ctor.prototype.start = function () {
    p0.prototype.start.call(this);
  };
  _ctor.prototype.hide = function () {
    $9PrefabManager.PrefabManager.getInstance().hide(this.node);
  };
  return cc__decorate([_0x55c002], _ctor);
}($9BaseComponent.BaseComponent);
exports.BasePrefab = exp_BasePrefab;