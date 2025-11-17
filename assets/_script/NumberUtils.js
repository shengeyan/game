var cc__decorate = __decorate;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.NumberUtils = undefined;
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
cc__decorator.property;
var exp_NumberUtils = function () {
  function _ctor() {}
  _ctor.numToStrBySymbol = function () {
    return "";
  };
  _ctor.numToStrByWord = function (p0) {
    if (p0 < 1e4) {
      return p0 + "";
    } else {
      if (p0 < 1e8) {
        return Math.floor(p0 / 100) / 100 + "万";
      } else {
        return Math.floor(p0 / 1e6) / 100 + "亿";
      }
    }
  };
  _ctor.getNumberByUnit = function (p0) {
    var _Im = this._unitArr.indexOf(p0);
    if (-1 == _Im) {
      return 1;
    } else {
      return Number("1E" + 4 * (_Im + 1));
    }
  };
  _ctor.changeNumberUnit = function (p0, p1, p2) {
    undefined === p1 && (p1 = 2);
    undefined === p2 && (p2 = true);
    var _Pn = false;
    var _PQ = p0;
    var _Qx = "";
    var _QX = 0;
    var _Rw = "";
    if (_PQ < 0) {
      _PQ = Math.abs(p0);
      _Pn = true;
    }
    if (_PQ < 1e4) {
      var _Uz = Number("1E0");
      var _Vm = Math.floor(_PQ * _Uz) / _Uz + "";
      if (_Pn) {
        return "-" + _Vm;
      } else {
        return _Vm;
      }
    }
    var _Za = 0;
    for (var _ZE = 4; _Za < this._unitArr.length; _Za++, _ZE += 4) {
      var _bbs = Number("1E" + _ZE);
      if (_PQ >= _bbs && _PQ < Number("1E" + (_ZE + 4))) {
        _QX = _PQ / _bbs;
        p2 && (_Qx = this._unitArr[_Za]);
        break;
      }
    }
    if (_QX < 0) {
      _Rw = _Qx;
    } else {
      var _bie = Math.floor(_QX) + "";
      var _bje = Number("1E" + (4 - _bie.length));
      _bie && (_Rw = parseFloat((Math.floor(_QX * _bje) / _bje).toFixed(p1)).toString() + _Qx);
    }
    if (_Pn) {
      return "-" + _Rw;
    } else {
      return _Rw;
    }
  };
  _ctor.getNumUnit = function (p0) {
    var _bqi = p0;
    _bqi < 0 && (_bqi = Math.abs(p0));
    var _brV = 0;
    for (var _bsz = 4; _brV < this._unitArr.length; _brV++, _bsz += 4) {
      var _bun = Number("1E" + _bsz);
      if (_bqi >= _bun && _bqi < Number("1E" + (_bsz + 4))) {
        return this._unitArr[_brV];
      }
    }
    return "";
  };
  _ctor.strToNum = function (p0) {
    undefined === p0 && (p0 = "0");
    var _bAs = p0.match(/[\u4e00-\u9fa5]+/g);
    var _bBA = _bAs ? this.getNumberByUnit(_bAs[0]) : 1;
    var _bCW = 0 == p0.indexOf("-") ? -1 : 1;
    var _bEe = 0 == p0.indexOf("-") ? 1 : 0;
    p0.match(/\d*\.*\d*/g);
    return _bCW * _bBA * parseFloat(p0.match(/\d*\.*\d*/g)[_bEe]);
  };
  _ctor._unitArr = ["万", "亿", "兆", "京", "垓", "秭", "穣", "沟", "涧", "正", "载", "极", "恒河沙", "阿僧祇", "那由他", "不可思议", "无量", "大数", "q", "r", "s", "t", "u", "v", "w", "x", "y", "z", "A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L", "M", "N", "O", "P", "Q", "R", "S", "T", "U", "V", "W", "X", "Y", "Z"];
  return cc__decorate([ccp_ccclass], _ctor);
}();
exports.NumberUtils = exp_NumberUtils;