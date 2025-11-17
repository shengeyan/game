var cc__decorate = __decorate;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.ZFBRecorder = undefined;
var $9Instance = require("Instance");
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
cc__decorator.property;
window.my;
var exp_ZFBRecorder = function () {
  function _ctor() {}
  var _AU;
  _AU = _ctor;
  _ctor.getInstance = function () {
    return $9Instance.Instance.get(_AU);
  };
  _ctor.prototype.initGameRecorderManager = function () {};
  _ctor.prototype.start = function () {};
  _ctor.prototype.stop = function () {};
  _ctor.prototype.pause = function () {};
  _ctor.prototype.resume = function () {};
  _ctor.prototype.onStop = function () {};
  _ctor.prototype.shareAppMessage = function () {};
  return _AU = cc__decorate([ccp_ccclass], _ctor);
}();
exports.ZFBRecorder = exp_ZFBRecorder;