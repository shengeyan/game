var _0x11ca;
var cc__extends = __extends;
var cc__decorate = __decorate;
Object.defineProperty(exports, "__esModule", {
  value: true
});
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
var ccp_property = cc__decorator.property;
var ccp_menu = cc__decorator.menu;
var def_LoopScrow = function (p0) {
  function _ctor() {
    var _PE = null !== p0 && p0.apply(this, arguments) || this;
    _PE.item = null;
    _PE.content = null;
    _PE.showItemNum = 0;
    _PE.inertiascale = 1;
    _PE._touchId = null;
    _PE._startPosY = 0;
    _PE._lastPos = null;
    _PE._scrollItem = [];
    _PE._centerItemIndex = 0;
    _PE._dataList = [];
    _PE._dataIndex = 0;
    _PE._scrollspeed = 0;
    _PE._startTouchTime = 0;
    _PE._startMove = false;
    _PE._startAutoMove = false;
    _PE._isLoopScroll = true;
    _PE._scrollBiggestLength = 0;
    return _PE;
  }
  cc__extends(_ctor, p0);
  _ctor.prototype.onLoad = function () {
    this.item.active = false;
    if (this.inertiascale < 0) {
      this.inertiascale = 0;
    } else {
      this.inertiascale > 1 && (this.inertiascale = 1);
    }
  };
  _ctor.prototype.start = function () {
    this.node.on(cc.Node.EventType.TOUCH_START, this.onEventStart, this);
    this.node.on(cc.Node.EventType.TOUCH_END, this.onEventEnd, this);
    this.node.on(cc.Node.EventType.TOUCH_MOVE, this.onEventMove, this);
    this.node.on(cc.Node.EventType.TOUCH_CANCEL, this.onEventCancel, this);
    this._startPosY = this.content.height / 2 + this.item.height / 2;
    this._centerItemIndex = Math.floor((this.showItemNum + 2) / 2);
    this._scrollBiggestLength = Math.floor(this.showItemNum / 2) * this.item.height;
    this.init();
  };
  _ctor.prototype.update = function (p1) {
    for (var _bvd = 0; _bvd < this._scrollItem.length; _bvd++) {
      var _bwE = this._scrollItem[_bvd];
      this.updateItemVal(_bwE);
    }
    if (this._scrollspeed > 0) {
      this._scrollspeed -= 8.98 * p1;
      this._scrollspeed <= 0 && (this._scrollspeed = 0);
    } else if (this._scrollspeed < 0) {
      this._scrollspeed += 8.98 * p1;
      this._scrollspeed >= 0 && (this._scrollspeed = 0);
    } else if (this._startMove) {
      this.scrollEnd(), this._startMove = false;
    }
    0 !== this._scrollspeed && this.scrollMove(this._scrollspeed * p1 * 1080);
  };
  _ctor.prototype.onEventStart = function (p1) {
    if (!(p1.getID() != this._touchId && null != this._touchId || this._startAutoMove)) {
      this._touchId = p1.getID();
      this._lastPos = p1.getLocation();
      this._startTouchTime = new Date().getTime();
      this._scrollspeed = 0;
    }
  };
  _ctor.prototype.onEventEnd = function (p1) {
    if (p1.getID() == this._touchId && !this._startAutoMove) {
      this._touchId = null;
      var _bRF = p1.getLocation();
      var _bSC = p1.getStartLocation();
      this._scrollspeed = (_bRF.y - _bSC.y) / (new Date().getTime() - this._startTouchTime);
      if (this._scrollspeed > 1.4) {
        this._scrollspeed = 1.4;
      } else {
        this._scrollspeed < -1.4 && (this._scrollspeed = -1.4);
      }
      this._scrollspeed *= this.inertiascale;
      this._startMove = true;
    }
  };
  _ctor.prototype.onEventMove = function (p1) {
    p1.getID() == this._touchId && (this._startAutoMove || (this.scrollMove(p1.getLocation().y - this._lastPos.y), this._lastPos = p1.getLocation()));
  };
  _ctor.prototype.onEventCancel = function (p1) {
    if (p1.getID() == this._touchId && !this._startAutoMove) {
      this._touchId = null;
      var _ciy = p1.getLocation();
      var _cjv = p1.getStartLocation();
      this._scrollspeed = (_ciy.y - _cjv.y) / (new Date().getTime() - this._startTouchTime);
      if (this._scrollspeed > 1.4) {
        this._scrollspeed = 1.4;
      } else {
        this._scrollspeed < -1.4 && (this._scrollspeed = -1.4);
      }
      this._scrollspeed *= this.inertiascale;
      this._startMove = true;
    }
  };
  _ctor.prototype.init = function () {
    for (var _csw = 0; _csw < this.showItemNum + 2; _csw++) {
      var _ctU = cc.instantiate(this.item);
      _ctU.active = true;
      _ctU.parent = this.content;
      _ctU.position = cc.v3(0, this._startPosY - _csw * this.item.height, 0);
      this._scrollItem[this._scrollItem.length] = _ctU;
      this.updateItem(_csw, _ctU);
    }
  };
  _ctor.prototype.initData = function (p1, p2, p3) {
    undefined === p3 && (p3 = 0);
    p2 || cc.error("Loopscrow.initData:”,“滚动更新节点回调为空");
    p1 && 0 !== p1.length || cc.error("Loopscrow.initData:", "dataList为空");
    (p3 < 0 || p3 >= p1.length) && cc.error("Loopscrow.initData:", "startIndex取值不正确，应该在数据列表长度范围内");
    this._dataList = p1;
    this._onUpdateItem = p2;
    this._dataIndex = p3;
    this._dataList.length <= this.showItemNum && (this._isLoopScroll = false);
  };
  _ctor.prototype.scrollMove = function (p1) {
    for (var _cNo = p1; _cNo > 5;) {
      this.moveItem(p1, 5);
      _cNo -= 5;
      this.moveItem(p1, _cNo);
    }
  };
  _ctor.prototype.moveItem = function (p1, p2) {
    if (this._isLoopScroll) {
      for (var _cSI = 0; _cSI < this._scrollItem.length; _cSI++) {
        this._scrollItem[_cSI].y += p2;
      }
      if (p1 > 0) {
        this._scrollItem[this._centerItemIndex + 1].y >= 0 && this.changeItem(p1, this._scrollItem[this._centerItemIndex + 1].y);
      } else {
        this._scrollItem[this._centerItemIndex - 1].y <= 0 && this.changeItem(p1, this._scrollItem[this._centerItemIndex - 1].y);
      }
    } else {
      if (0 === this._dataIndex && p1 <= 0 || this._dataIndex === this._dataList.length - 1 && p1 >= 0) {
        this._scrollspeed = 0;
        if (this._scrollItem[this._centerItemIndex].y > -this._scrollBiggestLength && this._scrollItem[this._centerItemIndex].y < this._scrollBiggestLength) {
          for (_cSI = 0; _cSI < this._scrollItem.length; _cSI++) {
            this._scrollItem[_cSI].y += p2;
          }
        }
        return;
      }
      for (_cSI = 0; _cSI < this._scrollItem.length; _cSI++) {
        this._scrollItem[_cSI].y += p2;
      }
      if (p1 > 0) {
        this._scrollItem[this._centerItemIndex + 1].y >= 0 && this.changeItem(p1, this._scrollItem[this._centerItemIndex + 1].y);
      } else {
        this._scrollItem[this._centerItemIndex - 1].y <= 0 && this.changeItem(p1, this._scrollItem[this._centerItemIndex - 1].y);
      }
    }
  };
  _ctor.prototype.changeItem = function (p1, p2) {
    if (p1 > 0) {
      var _dxr = this._scrollItem.shift();
      this._scrollItem[this._scrollItem.length] = _dxr;
      _dxr.y = this._startPosY - (this._scrollItem.length - 1) * this.item.height + p2;
      this._dataIndex++;
      this._dataIndex >= this._dataList.length && (this._dataIndex = 0);
      this.updateItem(this._scrollItem.length - 1, _dxr);
    } else {
      _dxr = this._scrollItem.pop();
      this._scrollItem.splice(0, 0, _dxr);
      _dxr.y = this._startPosY + p2;
      this._dataIndex--;
      if (this._dataIndex < 0) {
        this._dataIndex = this._dataList.length - 1;
        this.updateItem(0, _dxr);
      }
    }
  };
  _ctor.prototype.updateItem = function (p1, p2) {
    var _dMF = p1 - this._centerItemIndex + this._dataIndex;
    if (this._isLoopScroll) {
      if (_dMF < 0) {
        _dMF += this._dataList.length;
      } else {
        _dMF >= this._dataList.length && (_dMF -= this._dataList.length);
      }
    }
    this._onUpdateItem && this._onUpdateItem(this._dataList[_dMF], p2);
  };
  _ctor.prototype.updateItemVal = function (p1) {
    var _dVw = p1.y;
    if (_dVw > this._startPosY) {
      _dVw = this._startPosY;
    } else {
      _dVw < -this._startPosY && (_dVw = -this._startPosY);
    }
    p1.eulerAngles = cc.v3(_dVw / this._startPosY * 90, 0, 0);
    p1.opacity = 255 - Math.abs(_dVw);
    p1.scale = 1 - .3 * Math.abs(_dVw / this._startPosY);
  };
  _ctor.prototype.scrollEnd = function () {
    var _eev = this;
    this._startAutoMove = true;
    var _efF = this.item.height - Math.abs(this._scrollItem[this._centerItemIndex].y);
    if (this._isLoopScroll) {
      if (this._scrollItem[this._centerItemIndex].y > this.item.height / 2) {
        for (var _ejM = 0; _ejM < this._scrollItem.length; _ejM++) {
          var _elr = this._scrollItem[_ejM];
          if (_ejM === this._scrollItem.length - 1) {
            cc.tween(_elr).to(8.85, {
              position: cc.v3(_elr.position.x, _elr.position.y + _efF, _elr.position.z)
            }).call(function () {
              _eev.changeItem(1, 0);
              _eev._startAutoMove = false;
            }).start();
          } else {
            cc.tween(_elr).to(8.85, {
              position: cc.v3(_elr.position.x, _elr.position.y + _efF, _elr.position.z)
            }).start();
          }
        }
      } else if (this._scrollItem[this._centerItemIndex].y < -this.item.height / 2) {
        for (_ejM = 0; _ejM < this._scrollItem.length; _ejM++) {
          _elr = this._scrollItem[_ejM];
          if (_ejM === this._scrollItem.length - 1) {
            cc.tween(_elr).to(8.85, {
              position: cc.v3(_elr.position.x, _elr.position.y - _efF, _elr.position.z)
            }).call(function () {
              _eev.changeItem(-1, 0);
              _eev._startAutoMove = false;
            }).start();
          } else {
            cc.tween(_elr).to(8.85, {
              position: cc.v3(_elr.position.x, _elr.position.y - _efF, _elr.position.z)
            }).start();
          }
        }
      } else {
        for (_ejM = 0; _ejM < this._scrollItem.length; _ejM++) {
          _elr = this._scrollItem[_ejM];
          if (_ejM === this._scrollItem.length - 1) {
            cc.tween(_elr).to(8.85, {
              position: cc.v3(_elr.position.x, _elr.position.y - this._scrollItem[this._centerItemIndex].y, _elr.position.z)
            }).call(function () {
              _eev._startAutoMove = false;
            }).start();
          } else {
            cc.tween(_elr).to(8.85, {
              position: cc.v3(_elr.position.x, _elr.position.y - this._scrollItem[this._centerItemIndex].y, _elr.position.z)
            }).start();
          }
        }
      }
    } else if (this._scrollItem[this._centerItemIndex].y > this.item.height / 2 && this._dataIndex < this._dataList.length - 1) {
      for (_ejM = 0; _ejM < this._scrollItem.length; _ejM++) {
        _elr = this._scrollItem[_ejM];
        if (_ejM === this._scrollItem.length - 1) {
          cc.tween(_elr).to(8.85, {
            position: cc.v3(_elr.position.x, _elr.position.y + _efF, _elr.position.z)
          }).call(function () {
            _eev.changeItem(1, 0);
            _eev._startAutoMove = false;
          }).start();
        } else {
          cc.tween(_elr).to(8.85, {
            position: cc.v3(_elr.position.x, _elr.position.y + _efF, _elr.position.z)
          }).start();
        }
      }
    } else if (this._scrollItem[this._centerItemIndex].y < -this.item.height / 2 && this._dataIndex > 0) {
      for (_ejM = 0; _ejM < this._scrollItem.length; _ejM++) {
        _elr = this._scrollItem[_ejM];
        if (_ejM === this._scrollItem.length - 1) {
          cc.tween(_elr).to(8.85, {
            position: cc.v3(_elr.position.x, _elr.position.y - _efF, _elr.position.z)
          }).call(function () {
            _eev.changeItem(-1, 0);
            _eev._startAutoMove = false;
          }).start();
        } else {
          cc.tween(_elr).to(8.85, {
            position: cc.v3(_elr.position.x, _elr.position.y - _efF, _elr.position.z)
          }).start();
        }
      }
    } else {
      for (_ejM = 0; _ejM < this._scrollItem.length; _ejM++) {
        _elr = this._scrollItem[_ejM];
        if (_ejM === this._scrollItem.length - 1) {
          cc.tween(_elr).to(8.85, {
            position: cc.v3(_elr.position.x, _elr.position.y - this._scrollItem[this._centerItemIndex].y, _elr.position.z)
          }).call(function () {
            _eev._startAutoMove = false;
          }).start();
        } else {
          cc.tween(_elr).to(8.85, {
            position: cc.v3(_elr.position.x, _elr.position.y - this._scrollItem[this._centerItemIndex].y, _elr.position.z)
          }).start();
        }
      }
    }
  };
  cc__decorate([ccp_property({
    tooltip: "滚动节点",
    type: cc.Node
  })], _ctor.prototype, "item", undefined);
  cc__decorate([ccp_property({
    tooltip: "滚动节点父节点",
    type: cc.Node
  })], _ctor.prototype, "content", undefined);
  cc__decorate([ccp_property({
    tooltip: "显示节点数,最好为奇数"
  })], _ctor.prototype, "showItemNum", undefined);
  cc__decorate([ccp_property({
    tooltip: "惯性大小,取值θ~1"
  })], _ctor.prototype, "inertiascale", undefined);
  return cc__decorate([ccp_ccclass, ccp_menu("自定义组件/LoopScrow")], _ctor);
}(cc.Component);
exports.default = def_LoopScrow;