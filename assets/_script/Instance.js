var cc__spreadArrays = __spreadArrays;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.Instance = undefined;
var exp_Instance = function () {
  function _ctor() {}
  _ctor.get = function (p0) {
    var _rM = [];
    for (var _sr = 1; _sr < arguments.length; _sr++) {
      _rM[_sr - 1] = arguments[_sr];
    }
    null == p0.__Instance__ && (p0.__Instance__ = new (p0.bind.apply(p0, cc__spreadArrays([undefined], _rM)))());
    return p0.__Instance__;
  };
  return _ctor;
}();
exports.Instance = exp_Instance;