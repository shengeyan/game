Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.LZString = undefined;
var _0x1fcfb4 = String.fromCharCode;
var _0x58b5d3 = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=";
var _0x35fcc7 = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+-$";
var _0xce6d9e = {};
function _0xd4f813(p0, p1) {
  if (!_0xce6d9e[p0]) {
    _0xce6d9e[p0] = {};
    for (var _ky = 0; _ky < p0.length; _ky++) {
      _0xce6d9e[p0][p0.charAt(_ky)] = _ky;
    }
  }
  return _0xce6d9e[p0][p1];
}
var exp_LZString = function () {
  function _ctor() {}
  _ctor.compressToBase64 = function (p0) {
    if (null == p0) {
      return "";
    }
    var _rL = _ctor._compress(p0, 6, function (p1) {
      return _0x58b5d3.charAt(p1);
    });
    switch (_rL.length % 4) {
      default:
      case 0:
        return _rL;
      case 1:
        return _rL + "===";
      case 2:
        return _rL + "==";
      case 3:
        return _rL + "=";
    }
  };
  _ctor.decompressFromBase64 = function (p0) {
    if (null == p0) {
      return "";
    } else {
      if ("" == p0) {
        return null;
      } else {
        return _ctor._decompress(p0.length, 32, function (p1) {
          return _0xd4f813(_0x58b5d3, p0.charAt(p1));
        });
      }
    }
  };
  _ctor.compressToUTF16 = function (p0) {
    if (null == p0) {
      return "";
    } else {
      return _ctor._compress(p0, 15, function (p1) {
        return _0x1fcfb4(p1 + 32);
      }) + " ";
    }
  };
  _ctor.decompressFromUTF16 = function (p0) {
    if (null == p0) {
      return "";
    } else {
      if ("" == p0) {
        return null;
      } else {
        return _ctor._decompress(p0.length, 16384, function (p1) {
          return p0.charCodeAt(p1) - 32;
        });
      }
    }
  };
  _ctor.compressToUint8Array = function (p0) {
    var _UA = _ctor.compress(p0);
    var _VB = null;
    var _Wd = new Uint8Array(2 * _UA.length);
    for (var _Xq = 0; _Xq < _UA.length; _Xq++) {
      _VB = _UA.charCodeAt(_Xq);
      _Wd[2 * _Xq] = _VB >>> 8;
      _Wd[2 * _Xq + 1] = _VB % 256;
    }
    return _Wd;
  };
  _ctor.decompressFromUint8Array = function (p0) {
    if (null == p0) {
      return _ctor.decompress(p0);
    }
    var _bfv = new Array(p0.length / 2);
    for (var _bgD = 0; _bgD < _bfv.length; _bgD++) {
      _bfv[_bgD] = 256 * p0[2 * _bgD] + p0[2 * _bgD + 1];
    }
    var _bjT = [];
    _bfv.forEach(function (p1) {
      _bjT.push(_0x1fcfb4(p1));
    });
    return _ctor.decompress(_bjT.join(""));
  };
  _ctor.compressToEncodedURIComponent = function (p0) {
    if (null == p0) {
      return "";
    } else {
      return _ctor._compress(p0, 6, function (p1) {
        return _0x35fcc7.charAt(p1);
      });
    }
  };
  _ctor.decompressFromEncodedURIComponent = function (p0) {
    if (null == p0) {
      return "";
    } else {
      if ("" == p0) {
        return null;
      } else {
        return p0 = p0.replace(/ /g, "+"), _ctor._decompress(p0.length, 32, function (p1) {
          return _0xd4f813(_0x35fcc7, p0.charAt(p1));
        });
      }
    }
  };
  _ctor.compress = function (p0) {
    return _ctor._compress(p0, 16, function (p1) {
      return _0x1fcfb4(p1);
    });
  };
  _ctor._compress = function (p0, p1, p2) {
    if (null == p0) {
      return "";
    }
    var _bHn;
    var _bHI;
    var _bId;
    var _bIy = {};
    var _bIY = {};
    var _bJy = "";
    var _bJY = "";
    var _bKy = "";
    var _bKY = 2;
    var _bLx = 3;
    var _bLW = 2;
    var _bMv = [];
    var _bMV = 0;
    var _bNu = 0;
    for (_bId = 0; _bId < p0.length; _bId++) {
      _bJy = p0.charAt(_bId);
      if (!Object.prototype.hasOwnProperty.call(_bIy, _bJy)) {
        _bIy[_bJy] = _bLx++;
        _bIY[_bJy] = true;
      }
      _bJY = _bKy + _bJy;
      if (Object.prototype.hasOwnProperty.call(_bIy, _bJY)) {
        _bKy = _bJY;
      } else {
        if (Object.prototype.hasOwnProperty.call(_bIY, _bKy)) {
          if (_bKy.charCodeAt(0) < 256) {
            for (_bHn = 0; _bHn < _bLW; _bHn++) {
              _bMV <<= 1;
              if (_bNu == p1 - 1) {
                _bNu = 0;
                _bMv.push(p2(_bMV));
                _bMV = 0;
              } else {
                _bNu++;
              }
            }
            _bHI = _bKy.charCodeAt(0);
            for (_bHn = 0; _bHn < 8; _bHn++) {
              _bMV = _bMV << 1 | 1 & _bHI;
              if (_bNu == p1 - 1) {
                _bNu = 0;
                _bMv.push(p2(_bMV));
                _bMV = 0;
              } else {
                _bNu++;
              }
              _bHI >>= 1;
            }
          } else {
            _bHI = 1;
            for (_bHn = 0; _bHn < _bLW; _bHn++) {
              _bMV = _bMV << 1 | _bHI;
              if (_bNu == p1 - 1) {
                _bNu = 0;
                _bMv.push(p2(_bMV));
                _bMV = 0;
              } else {
                _bNu++;
              }
              _bHI = 0;
            }
            _bHI = _bKy.charCodeAt(0);
            for (_bHn = 0; _bHn < 16; _bHn++) {
              _bMV = _bMV << 1 | 1 & _bHI;
              if (_bNu == p1 - 1) {
                _bNu = 0;
                _bMv.push(p2(_bMV));
                _bMV = 0;
              } else {
                _bNu++;
              }
              _bHI >>= 1;
            }
          }
          if (0 == --_bKY) {
            _bKY = Math.pow(2, _bLW);
            _bLW++;
          }
          delete _bIY[_bKy];
        } else {
          _bHI = _bIy[_bKy];
          for (_bHn = 0; _bHn < _bLW; _bHn++) {
            _bMV = _bMV << 1 | 1 & _bHI;
            if (_bNu == p1 - 1) {
              _bNu = 0;
              _bMv.push(p2(_bMV));
              _bMV = 0;
            } else {
              _bNu++;
            }
            _bHI >>= 1;
          }
        }
        if (0 == --_bKY) {
          _bKY = Math.pow(2, _bLW);
          _bLW++;
        }
        _bIy[_bJY] = _bLx++;
        _bKy = String(_bJy);
      }
    }
    if ("" !== _bKy) {
      if (Object.prototype.hasOwnProperty.call(_bIY, _bKy)) {
        if (_bKy.charCodeAt(0) < 256) {
          for (_bHn = 0; _bHn < _bLW; _bHn++) {
            _bMV <<= 1;
            if (_bNu == p1 - 1) {
              _bNu = 0;
              _bMv.push(p2(_bMV));
              _bMV = 0;
            } else {
              _bNu++;
            }
          }
          _bHI = _bKy.charCodeAt(0);
          for (_bHn = 0; _bHn < 8; _bHn++) {
            _bMV = _bMV << 1 | 1 & _bHI;
            if (_bNu == p1 - 1) {
              _bNu = 0;
              _bMv.push(p2(_bMV));
              _bMV = 0;
            } else {
              _bNu++;
            }
            _bHI >>= 1;
          }
        } else {
          _bHI = 1;
          for (_bHn = 0; _bHn < _bLW; _bHn++) {
            _bMV = _bMV << 1 | _bHI;
            if (_bNu == p1 - 1) {
              _bNu = 0;
              _bMv.push(p2(_bMV));
              _bMV = 0;
            } else {
              _bNu++;
            }
            _bHI = 0;
          }
          _bHI = _bKy.charCodeAt(0);
          for (_bHn = 0; _bHn < 16; _bHn++) {
            _bMV = _bMV << 1 | 1 & _bHI;
            if (_bNu == p1 - 1) {
              _bNu = 0;
              _bMv.push(p2(_bMV));
              _bMV = 0;
            } else {
              _bNu++;
            }
            _bHI >>= 1;
          }
        }
        if (0 == --_bKY) {
          _bKY = Math.pow(2, _bLW);
          _bLW++;
        }
        delete _bIY[_bKy];
      } else {
        _bHI = _bIy[_bKy];
        for (_bHn = 0; _bHn < _bLW; _bHn++) {
          _bMV = _bMV << 1 | 1 & _bHI;
          if (_bNu == p1 - 1) {
            _bNu = 0;
            _bMv.push(p2(_bMV));
            _bMV = 0;
          } else {
            _bNu++;
          }
          _bHI >>= 1;
        }
      }
      if (0 == --_bKY) {
        _bKY = Math.pow(2, _bLW);
        _bLW++;
      }
    }
    _bHI = 2;
    for (_bHn = 0; _bHn < _bLW; _bHn++) {
      _bMV = _bMV << 1 | 1 & _bHI;
      if (_bNu == p1 - 1) {
        _bNu = 0;
        _bMv.push(p2(_bMV));
        _bMV = 0;
      } else {
        _bNu++;
      }
      _bHI >>= 1;
    }
    for (;;) {
      _bMV <<= 1;
      if (_bNu == p1 - 1) {
        _bMv.push(p2(_bMV));
        break;
      }
      _bNu++;
    }
    return _bMv.join("");
  };
  _ctor.decompress = function (p0) {
    if (null == p0) {
      return "";
    } else {
      if ("" == p0) {
        return null;
      } else {
        return _ctor._decompress(p0.length, 32768, function (p1) {
          return p0.charCodeAt(p1);
        });
      }
    }
  };
  _ctor._decompress = function (p0, p1, p2) {
    var _epI;
    var _eqd;
    var _eqy;
    var _eqT;
    var _ero;
    var _erJ;
    var _ese;
    var _esz = [];
    var _esZ = 4;
    var _ety = 4;
    var _etX = 3;
    var _euw = "";
    var _euW = [];
    var _evw = {
      val: p2(0),
      position: p1,
      index: 1
    };
    for (_epI = 0; _epI < 3; _epI += 1) {
      _esz[_epI] = _epI;
    }
    _eqy = 0;
    _ero = Math.pow(2, 2);
    for (_erJ = 1; _erJ != _ero;) {
      _eqT = _evw.val & _evw.position;
      _evw.position >>= 1;
      if (0 == _evw.position) {
        _evw.position = p1;
        _evw.val = p2(_evw.index++);
      }
      _eqy |= (_eqT > 0 ? 1 : 0) * _erJ;
      _erJ <<= 1;
    }
    switch (_eqy) {
      case 0:
        _eqy = 0;
        _ero = Math.pow(2, 8);
        for (_erJ = 1; _erJ != _ero;) {
          _eqT = _evw.val & _evw.position;
          _evw.position >>= 1;
          if (0 == _evw.position) {
            _evw.position = p1;
            _evw.val = p2(_evw.index++);
          }
          _eqy |= (_eqT > 0 ? 1 : 0) * _erJ;
          _erJ <<= 1;
        }
        _ese = _0x1fcfb4(_eqy);
        break;
      case 1:
        _eqy = 0;
        _ero = Math.pow(2, 16);
        for (_erJ = 1; _erJ != _ero;) {
          _eqT = _evw.val & _evw.position;
          _evw.position >>= 1;
          if (0 == _evw.position) {
            _evw.position = p1;
            _evw.val = p2(_evw.index++);
          }
          _eqy |= (_eqT > 0 ? 1 : 0) * _erJ;
          _erJ <<= 1;
        }
        _ese = _0x1fcfb4(_eqy);
        break;
      case 2:
        return "";
    }
    _esz[3] = _ese;
    _eqd = _ese;
    for (_euW.push(_ese);;) {
      if (_evw.index > p0) {
        return "";
      }
      _eqy = 0;
      _ero = Math.pow(2, _etX);
      for (_erJ = 1; _erJ != _ero;) {
        _eqT = _evw.val & _evw.position;
        _evw.position >>= 1;
        if (0 == _evw.position) {
          _evw.position = p1;
          _evw.val = p2(_evw.index++);
        }
        _eqy |= (_eqT > 0 ? 1 : 0) * _erJ;
        _erJ <<= 1;
      }
      switch (_ese = _eqy) {
        case 0:
          _eqy = 0;
          _ero = Math.pow(2, 8);
          for (_erJ = 1; _erJ != _ero;) {
            _eqT = _evw.val & _evw.position;
            _evw.position >>= 1;
            if (0 == _evw.position) {
              _evw.position = p1;
              _evw.val = p2(_evw.index++);
            }
            _eqy |= (_eqT > 0 ? 1 : 0) * _erJ;
            _erJ <<= 1;
          }
          _esz[_ety++] = _0x1fcfb4(_eqy);
          _ese = _ety - 1;
          _esZ--;
          break;
        case 1:
          _eqy = 0;
          _ero = Math.pow(2, 16);
          for (_erJ = 1; _erJ != _ero;) {
            _eqT = _evw.val & _evw.position;
            _evw.position >>= 1;
            if (0 == _evw.position) {
              _evw.position = p1;
              _evw.val = p2(_evw.index++);
            }
            _eqy |= (_eqT > 0 ? 1 : 0) * _erJ;
            _erJ <<= 1;
          }
          _esz[_ety++] = _0x1fcfb4(_eqy);
          _ese = _ety - 1;
          _esZ--;
          break;
        case 2:
          return _euW.join("");
      }
      if (0 == _esZ) {
        _esZ = Math.pow(2, _etX);
        _etX++;
      }
      if (_esz[_ese]) {
        _euw = _esz[_ese];
      } else {
        if (_ese !== _ety) {
          return null;
        }
        _euw = _eqd + _eqd.charAt(0);
      }
      _euW.push(_euw);
      _esz[_ety++] = _eqd + _euw.charAt(0);
      _eqd = _euw;
      if (0 == --_esZ) {
        _esZ = Math.pow(2, _etX);
        _etX++;
      }
    }
  };
  return _ctor;
}();
exports.LZString = exp_LZString;