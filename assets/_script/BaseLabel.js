var _0x;
var cc__extends = __extends;
var cc__decorate = __decorate;
Object.defineProperty(exports, "__esModule", {
  value: true
});
var _0x74ee05;
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
var ccp_property = cc__decorator.property;
(function (p0) {
  p0[p0.NONE = 0] = "NONE";
  p0[p0.WIDTH = 1] = "WIDTH";
  p0[p0.BYTE = 2] = "BYTE";
})(_0x74ee05 || (_0x74ee05 = {}));
var def_BaseLabel = function (p0) {
  function _ctor() {
    var _SM = null !== p0 && p0.apply(this, arguments) || this;
    _SM.fixedType = _0x74ee05.NONE;
    _SM.fixedValue = 10;
    _SM.fixedString = "...";
    _SM.aLabel = "";
    _SM.oldLabel = "";
    return _SM;
  }
  cc__extends(_ctor, p0);
  Object.defineProperty(_ctor.prototype, "_string", {
    get() {
      return this.aLabel;
    },
    set(p1) {
      this.aLabel = p1;
      this.refreshView();
    },
    enumerable: false,
    configurable: true
  });
  _ctor.prototype.refreshView = function () {
    if (!this.isRefresh && this.node) {
      this.isRefresh = true;
      var _bgA = this.oldLabel = this.aLabel;
      switch (this.fixedType) {
        case _0x74ee05.WIDTH:
          this.fixedValue < this.fontSize && (this.fixedValue = this.fontSize);
          this._forceUpdateRenderData();
          this.node.width > this.fixedValue && this.labelWidth(_bgA);
          break;
        case _0x74ee05.BYTE:
          this.fixedValue < 2 && (this.fixedValue = 2);
          this.getLabelByteLength(_bgA) > this.fixedValue && this.labelByte(_bgA);
      }
      this.isRefresh = false;
    }
  };
  _ctor.prototype.labelWidth = function (p1) {
    var _bsP;
    for (var _btp = p1.length - 1; _btp > 0; _btp--) {
      _bsP = p1.substring(0, _btp);
      this.string = _bsP;
      this._forceUpdateRenderData();
      if (this.node.width < this.fixedValue) {
        return void (this.string = _bsP + this.fixedString);
      }
    }
  };
  _ctor.prototype.labelByte = function (p1) {
    var _bBb;
    for (var _bBB = p1.length - 1; _bBB > 0; _bBB--) {
      _bBb = p1.substring(0, _bBB);
      if (this.getLabelByteLength(_bBb) <= this.fixedValue) {
        return void (this.string = _bBb + this.fixedString);
      }
    }
  };
  _ctor.prototype.getLabelByteLength = function (p1, p2) {
    undefined === p2 && (p2 = "**");
    return p1.replace(/[^\x00-\xff]/g, p2).length;
  };
  cc__decorate([ccp_property({
    type: cc.Enum(_0x74ee05),
    serializable: true,
    displayName: "文本固定类型",
    tooltip: "WIDTH固定宽度\nBYTE固定字节\t\t\t长度  英文1个字节,中文（标点符号）2个字节  "
  })], _ctor.prototype, "fixedType", undefined);
  cc__decorate([ccp_property({
    serializable: true,
    displayName: "文本固定值"
  })], _ctor.prototype, "fixedValue", undefined);
  cc__decorate([ccp_property({
    serializable: true,
    displayName: "文本超出替换值 ...",
    tooltip: "超出长度的替换值 123456   123..."
  })], _ctor.prototype, "fixedString", undefined);
  return cc__decorate([ccp_ccclass], _ctor);
}(cc.Label);
exports.default = def_BaseLabel;