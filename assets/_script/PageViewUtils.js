Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.PageViewUtils = undefined;
var exp_PageViewUtils = function () {
  function _ctor() {}
  _ctor.loadFrame = function (p0, p1, p2, p3) {
    undefined === p3 && (p3 = 0.03333333333333333);
    var _hX = p0.getComponent(cc.PageView);
    var _je = p0.children[0].children[0];
    var _kj = null;
    var _kL = null;
    var _ln = 0;
    cc.director.getScheduler().unscheduleAllForTarget(_hX);
    _hX.schedule(function () {
      _kL = p1[_ln];
      if (0 == _ln) {
        p2(_je, _kL, _ln);
      } else {
        (_kj = cc.instantiate(_je)).parent = null;
        _kj.active = true;
        _hX.addPage(_kj);
        p2(_kj, _kL, _ln);
      }
      _ln++;
    }, p3, p1.length - 1);
  };
  return _ctor;
}();
exports.PageViewUtils = exp_PageViewUtils;