var _0x13a;
var cc__extends = __extends;
var cc__decorate = __decorate;
Object.defineProperty(exports, "__esModule", {
  value: true
});
var $9BaseComponent = require("BaseComponent");
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
cc__decorator.property;
var def_ToolTextBgSize = function (p0) {
  function _ctor() {
    return null !== p0 && p0.apply(this, arguments) || this;
  }
  cc__extends(_ctor, p0);
  _ctor.prototype.onLoad = function () {
    p0.prototype.onLoad.call(this);
    var _TO = this;
    var _Uq = this.node.getComponentInChildren(cc.Label) || this.node.getComponentInChildren(cc.RichText);
    _Uq.node.on(cc.Node.EventType.SIZE_CHANGED, function () {
      _TO.node.height < _Uq.node.height + 40 && (_TO.node.height = _Uq.node.height + 40);
    }, this);
  };
  return cc__decorate([ccp_ccclass], _ctor);
}($9BaseComponent.BaseComponent);
exports.default = def_ToolTextBgSize;