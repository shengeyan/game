Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.DeepCopyObjectUtils = undefined;
var exp_DeepCopyObjectUtils = function () {
  function _ctor() {}
  _ctor.deepCopy = function (p0) {
    var _gl;
    if ("[object Object]" == Object.prototype.toString.call(p0)) {
      _gl = {};
    } else {
      if ("[object Array]" != Object.prototype.toString.call(p0)) {
        return "不符合深拷贝的数据类型";
      }
      _gl = [];
    }
    for (var _lO in p0) {
      if ("object" == typeof p0[_lO]) {
        _gl[_lO] = this.deepCopy(p0[_lO]);
      } else {
        _gl[_lO] = p0[_lO];
      }
    }
    return _gl;
  };
  return _ctor;
}();
exports.DeepCopyObjectUtils = exp_DeepCopyObjectUtils;