Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.RandomUtils = undefined;
var exp_RandomUtils = function () {
  function _ctor() {}
  _ctor.rand = function () {
    var _fI = new Date().getTime();
    _fI += 100 * Math.random();
    return Number("0." + Math.sin(_fI).toString().substr(6));
  };
  _ctor.randInt = function (p0, p1) {
    return Math.floor(p0 + (p1 - p0 + 1) * this.rand());
  };
  _ctor.randFloat = function (p0, p1) {
    return p0 + (p1 - p0) * this.rand();
  };
  _ctor.getWeightRandom = function (p0, p1) {
    undefined === p1 && (p1 = "weight");
    var _qw = new Math.seedrandom(new Date().getTime());
    var _rJ = 0;
    for (var _sn = 0; _sn < p0.length; _sn++) {
      _rJ += 10 * p0[_sn][p1];
    }
    _rJ = Math.floor(_qw() * _rJ);
    for (_sn = 0; _sn < p0.length; _sn++) {
      if ((_rJ -= 10 * p0[_sn][p1]) <= 0) {
        return _sn;
      }
    }
    return 0;
  };
  return _ctor;
}();
exports.RandomUtils = exp_RandomUtils;