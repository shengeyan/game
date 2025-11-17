var _0x1e5e;
var cc__extends = __extends;
var cc__decorate = __decorate;
Object.defineProperty(exports, "__esModule", {
  value: true
});
var _0x481abb;
var _0x5e99d3;
var _0x2b9653;
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
var ccp_property = cc__decorator.property;
var ccp_disallowMultiple = cc__decorator.disallowMultiple;
var ccp_menu = cc__decorator.menu;
var ccp_executionOrder = cc__decorator.executionOrder;
var ccp_requireComponent = cc__decorator.requireComponent;
var $9ListItem = require("ListItem");
(function (p0) {
  p0[p0.NODE = 1] = "NODE";
  p0[p0.PREFAB = 2] = "PREFAB";
})(_0x481abb || (_0x481abb = {}));
(function (p0) {
  p0[p0.NORMAL = 1] = "NORMAL";
  p0[p0.ADHERING = 2] = "ADHERING";
  p0[p0.PAGE = 3] = "PAGE";
})(_0x5e99d3 || (_0x5e99d3 = {}));
(function (p0) {
  p0[p0.NONE = 0] = "NONE";
  p0[p0.SINGLE = 1] = "SINGLE";
  p0[p0.MULT = 2] = "MULT";
})(_0x2b9653 || (_0x2b9653 = {}));
var def_List = function (p0) {
  function _ctor() {
    var _beI = null !== p0 && p0.apply(this, arguments) || this;
    _beI.templateType = _0x481abb.NODE;
    _beI.tmpNode = null;
    _beI.tmpPrefab = null;
    _beI._slideMode = _0x5e99d3.NORMAL;
    _beI.pageDistance = .3;
    _beI.pageChangeEvent = new cc.Component.EventHandler();
    _beI._virtual = true;
    _beI.cyclic = false;
    _beI.lackCenter = false;
    _beI.lackSlide = false;
    _beI._updateRate = 0;
    _beI.frameByFrameRenderNum = 0;
    _beI.renderEvent = new cc.Component.EventHandler();
    _beI.selectedMode = _0x2b9653.NONE;
    _beI.repeatEventSingle = false;
    _beI.selectedEvent = new cc.Component.EventHandler();
    _beI._selectedId = -1;
    _beI._forceUpdate = false;
    _beI._updateDone = true;
    _beI._numItems = 0;
    _beI._inited = false;
    _beI._needUpdateWidget = false;
    _beI._aniDelRuning = false;
    _beI._doneAfterUpdate = false;
    _beI.adhering = false;
    _beI._adheringBarrier = false;
    _beI.curPageNum = 0;
    return _beI;
  }
  cc__extends(_ctor, p0);
  Object.defineProperty(_ctor.prototype, "slideMode", {
    get() {
      return this._slideMode;
    },
    set(p1) {
      this._slideMode = p1;
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(_ctor.prototype, "virtual", {
    get() {
      return this._virtual;
    },
    set(p1) {
      null != p1 && (this._virtual = p1);
      0 != this._numItems && this._onScrolling();
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(_ctor.prototype, "updateRate", {
    get() {
      return this._updateRate;
    },
    set(p1) {
      p1 >= 0 && p1 <= 6 && (this._updateRate = p1);
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(_ctor.prototype, "selectedId", {
    get() {
      return this._selectedId;
    },
    set(p1) {
      var _bVH;
      var _bWe = this;
      switch (_bWe.selectedMode) {
        case _0x2b9653.SINGLE:
          if (!_bWe.repeatEventSingle && p1 == _bWe._selectedId) {
            return;
          }
          _bVH = _bWe.getItemByListId(p1);
          var _cbL = undefined;
          if (_bWe._selectedId >= 0) {
            _bWe._lastSelectedId = _bWe._selectedId;
          } else {
            _bWe._lastSelectedId = null;
          }
          _bWe._selectedId = p1;
          _bVH && ((_cbL = _bVH.getComponent($9ListItem.default)).selected = true);
          if (_bWe._lastSelectedId >= 0 && _bWe._lastSelectedId != _bWe._selectedId) {
            var _cld = _bWe.getItemByListId(_bWe._lastSelectedId);
            _cld && (_cld.getComponent($9ListItem.default).selected = false);
          }
          _bWe.selectedEvent && cc.Component.EventHandler.emitEvents([_bWe.selectedEvent], _bVH, p1 % this._actualNumItems, null == _bWe._lastSelectedId ? null : _bWe._lastSelectedId % this._actualNumItems);
          break;
        case _0x2b9653.MULT:
          if (!(_bVH = _bWe.getItemByListId(p1))) {
            return;
          }
          _cbL = _bVH.getComponent($9ListItem.default);
          _bWe._selectedId >= 0 && (_bWe._lastSelectedId = _bWe._selectedId);
          _bWe._selectedId = p1;
          var _cAq = !_cbL.selected;
          _cbL.selected = _cAq;
          var _cCf = _bWe.multSelected.indexOf(p1);
          if (_cAq && _cCf < 0) {
            _bWe.multSelected.push(p1);
          } else {
            !_cAq && _cCf >= 0 && _bWe.multSelected.splice(_cCf, 1);
          }
          _bWe.selectedEvent && cc.Component.EventHandler.emitEvents([_bWe.selectedEvent], _bVH, p1 % this._actualNumItems, null == _bWe._lastSelectedId ? null : _bWe._lastSelectedId % this._actualNumItems, _cAq);
      }
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(_ctor.prototype, "numItems", {
    get() {
      return this._actualNumItems;
    },
    set(p1) {
      var _cQS = this;
      if (_cQS.checkInited(false)) {
        if (null == p1 || p1 < 0) {
          cc.error("numItems set the wrong::", p1);
        } else {
          _cQS._actualNumItems = _cQS._numItems = p1;
          _cQS._forceUpdate = true;
          if (_cQS._virtual) {
            _cQS._resizeContent();
            _cQS.cyclic && (_cQS._numItems = _cQS._cyclicNum * _cQS._numItems);
            _cQS._onScrolling();
            _cQS.frameByFrameRenderNum || _cQS.slideMode != _0x5e99d3.PAGE || (_cQS.curPageNum = _cQS.nearestListId);
          } else {
            if (_cQS.cyclic) {
              _cQS._resizeContent();
              _cQS._numItems = _cQS._cyclicNum * _cQS._numItems;
            }
            var _dhZ = _cQS.content.getComponent(cc.Layout);
            _dhZ && (_dhZ.enabled = true);
            _cQS._delRedundantItem();
            _cQS.firstListId = 0;
            if (_cQS.frameByFrameRenderNum > 0) {
              var _dnm = _cQS.frameByFrameRenderNum > _cQS._numItems ? _cQS._numItems : _cQS.frameByFrameRenderNum;
              for (var _dqe = 0; _dqe < _dnm; _dqe++) {
                _cQS._createOrUpdateItem2(_dqe);
              }
              if (_cQS.frameByFrameRenderNum < _cQS._numItems) {
                _cQS._updateCounter = _cQS.frameByFrameRenderNum;
                _cQS._updateDone = false;
              }
            } else {
              for (_dqe = 0; _dqe < _cQS._numItems; _dqe++) {
                _cQS._createOrUpdateItem2(_dqe);
              }
              _cQS.displayItemNum = _cQS._numItems;
            }
          }
        }
      }
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(_ctor.prototype, "scrollView", {
    get() {
      return this._scrollView;
    },
    enumerable: false,
    configurable: true
  });
  _ctor.prototype.onLoad = function () {
    this._init();
  };
  _ctor.prototype.onDestroy = function () {
    var _dJY = this;
    cc.isValid(_dJY._itemTmp) && _dJY._itemTmp.destroy();
    cc.isValid(_dJY.tmpNode) && _dJY.tmpNode.destroy();
    _dJY._pool && _dJY._pool.clear();
  };
  _ctor.prototype.onEnable = function () {
    this._registerEvent();
    this._init();
    if (this._aniDelRuning) {
      this._aniDelRuning = false;
      if (this._aniDelItem) {
        this._aniDelBeforePos && (this._aniDelItem.position = this._aniDelBeforePos, delete this._aniDelBeforePos), this._aniDelBeforeScale && (this._aniDelItem.scale = this._aniDelBeforeScale, delete this._aniDelBeforeScale), delete this._aniDelItem;
      }
      if (this._aniDelCB) {
        this._aniDelCB(), delete this._aniDelCB;
      }
    }
  };
  _ctor.prototype.onDisable = function () {
    this._unregisterEvent();
  };
  _ctor.prototype._registerEvent = function () {
    var _ebW = this;
    _ebW.node.on(cc.Node.EventType.TOUCH_START, _ebW._onTouchStart, _ebW, true);
    _ebW.node.on("touch-up", _ebW._onTouchUp, _ebW);
    _ebW.node.on(cc.Node.EventType.TOUCH_CANCEL, _ebW._onTouchCancelled, _ebW, true);
    _ebW.node.on("scroll-began", _ebW._onScrollBegan, _ebW, true);
    _ebW.node.on("scroll-ended", _ebW._onScrollEnded, _ebW, true);
    _ebW.node.on("scrolling", _ebW._onScrolling, _ebW, true);
    _ebW.node.on(cc.Node.EventType.SIZE_CHANGED, _ebW._onSizeChanged, _ebW);
  };
  _ctor.prototype._unregisterEvent = function () {
    var _epy = this;
    _epy.node.off(cc.Node.EventType.TOUCH_START, _epy._onTouchStart, _epy, true);
    _epy.node.off("touch-up", _epy._onTouchUp, _epy);
    _epy.node.off(cc.Node.EventType.TOUCH_CANCEL, _epy._onTouchCancelled, _epy, true);
    _epy.node.off("scroll-began", _epy._onScrollBegan, _epy, true);
    _epy.node.off("scroll-ended", _epy._onScrollEnded, _epy, true);
    _epy.node.off("scrolling", _epy._onScrolling, _epy, true);
    _epy.node.off(cc.Node.EventType.SIZE_CHANGED, _epy._onSizeChanged, _epy);
  };
  _ctor.prototype._init = function () {
    var _eCW = this;
    if (!_eCW._inited) {
      _eCW._scrollView = _eCW.node.getComponent(cc.ScrollView);
      _eCW.content = _eCW._scrollView.content;
      if (_eCW.content) {
        _eCW._layout = _eCW.content.getComponent(cc.Layout);
        _eCW._align = _eCW._layout.type;
        _eCW._resizeMode = _eCW._layout.resizeMode;
        _eCW._startAxis = _eCW._layout.startAxis;
        _eCW._topGap = _eCW._layout.paddingTop;
        _eCW._rightGap = _eCW._layout.paddingRight;
        _eCW._bottomGap = _eCW._layout.paddingBottom;
        _eCW._leftGap = _eCW._layout.paddingLeft;
        _eCW._columnGap = _eCW._layout.spacingX;
        _eCW._lineGap = _eCW._layout.spacingY;
        _eCW._colLineNum;
        _eCW._verticalDir = _eCW._layout.verticalDirection;
        _eCW._horizontalDir = _eCW._layout.horizontalDirection;
        _eCW.setTemplateItem(cc.instantiate(_eCW.templateType == _0x481abb.PREFAB ? _eCW.tmpPrefab : _eCW.tmpNode));
        if (!(_eCW._slideMode != _0x5e99d3.ADHERING && _eCW._slideMode != _0x5e99d3.PAGE)) {
          _eCW._scrollView.inertia = false;
          _eCW._scrollView._onMouseWheel = function () {};
        }
        _eCW.virtual || (_eCW.lackCenter = false);
        _eCW._lastDisplayData = [];
        _eCW.displayData = [];
        _eCW._pool = new cc.NodePool();
        _eCW._forceUpdate = false;
        _eCW._updateCounter = 0;
        _eCW._updateDone = true;
        _eCW.curPageNum = 0;
        if (_eCW.cyclic) {
          _eCW._scrollView._processAutoScrolling = this._processAutoScrolling.bind(_eCW);
          _eCW._scrollView._startBounceBackIfNeeded = function () {
            return false;
          };
        }
        switch (_eCW._align) {
          case cc.Layout.Type.HORIZONTAL:
            switch (_eCW._horizontalDir) {
              case cc.Layout.HorizontalDirection.LEFT_TO_RIGHT:
                _eCW._alignCalcType = 1;
                break;
              case cc.Layout.HorizontalDirection.RIGHT_TO_LEFT:
                _eCW._alignCalcType = 2;
            }
            break;
          case cc.Layout.Type.VERTICAL:
            switch (_eCW._verticalDir) {
              case cc.Layout.VerticalDirection.TOP_TO_BOTTOM:
                _eCW._alignCalcType = 3;
                break;
              case cc.Layout.VerticalDirection.BOTTOM_TO_TOP:
                _eCW._alignCalcType = 4;
            }
            break;
          case cc.Layout.Type.GRID:
            switch (_eCW._startAxis) {
              case cc.Layout.AxisDirection.HORIZONTAL:
                switch (_eCW._verticalDir) {
                  case cc.Layout.VerticalDirection.TOP_TO_BOTTOM:
                    _eCW._alignCalcType = 3;
                    break;
                  case cc.Layout.VerticalDirection.BOTTOM_TO_TOP:
                    _eCW._alignCalcType = 4;
                }
                break;
              case cc.Layout.AxisDirection.VERTICAL:
                switch (_eCW._horizontalDir) {
                  case cc.Layout.HorizontalDirection.LEFT_TO_RIGHT:
                    _eCW._alignCalcType = 1;
                    break;
                  case cc.Layout.HorizontalDirection.RIGHT_TO_LEFT:
                    _eCW._alignCalcType = 2;
                }
            }
        }
        _eCW.content.removeAllChildren();
        _eCW._inited = true;
      } else {
        cc.error(_eCW.node.name + "'s cc.ScrollView unset content!");
      }
    }
  };
  _ctor.prototype._processAutoScrolling = function (p1) {
    this._scrollView._autoScrollAccumulatedTime += 1 * p1;
    var _gdN = Math.min(1, this._scrollView._autoScrollAccumulatedTime / this._scrollView._autoScrollTotalTime);
    if (this._scrollView._autoScrollAttenuate) {
      var _ghe = _gdN - 1;
      _gdN = _ghe * _ghe * _ghe * _ghe * _ghe + 1;
    }
    var _gjC = this._scrollView._autoScrollStartPosition.add(this._scrollView._autoScrollTargetDelta.mul(_gdN));
    var _glX = this._scrollView.getScrollEndedEventTiming();
    var _gnn = Math.abs(_gdN - 1) <= _glX;
    if (Math.abs(_gdN - 1) <= this._scrollView.getScrollEndedEventTiming() && !this._scrollView._isScrollEndedWithThresholdEventFired) {
      this._scrollView._dispatchEvent("scroll-ended-with-threshold");
      this._scrollView._isScrollEndedWithThresholdEventFired = true;
    }
    _gnn && (this._scrollView._autoScrolling = false);
    var _gvo = _gjC.sub(this._scrollView.getContentPosition());
    this._scrollView._moveContent(this._scrollView._clampDelta(_gvo), _gnn);
    this._scrollView._dispatchEvent("scrolling");
    if (!this._scrollView._autoScrolling) {
      this._scrollView._isBouncing = false;
      this._scrollView._scrolling = false;
      this._scrollView._dispatchEvent("scroll-ended");
    }
  };
  _ctor.prototype.setTemplateItem = function (p1) {
    if (p1) {
      var _gFk = this;
      _gFk._itemTmp = p1;
      if (_gFk._resizeMode == cc.Layout.ResizeMode.CHILDREN) {
        _gFk._itemSize = _gFk._layout.cellSize;
      } else {
        _gFk._itemSize = cc.size(p1.width, p1.height);
      }
      var _gLb = p1.getComponent($9ListItem.default);
      var _gMq = false;
      _gLb || (_gMq = true);
      _gMq && (_gFk.selectedMode = _0x2b9653.NONE);
      (_gLb = p1.getComponent(cc.Widget)) && _gLb.enabled && (_gFk._needUpdateWidget = true);
      _gFk.selectedMode == _0x2b9653.MULT && (_gFk.multSelected = []);
      switch (_gFk._align) {
        case cc.Layout.Type.HORIZONTAL:
          _gFk._colLineNum = 1;
          _gFk._sizeType = false;
          break;
        case cc.Layout.Type.VERTICAL:
          _gFk._colLineNum = 1;
          _gFk._sizeType = true;
          break;
        case cc.Layout.Type.GRID:
          switch (_gFk._startAxis) {
            case cc.Layout.AxisDirection.HORIZONTAL:
              var _hbF = _gFk.content.width - _gFk._leftGap - _gFk._rightGap;
              _gFk._colLineNum = Math.floor((_hbF + _gFk._columnGap) / (_gFk._itemSize.width + _gFk._columnGap));
              _gFk._sizeType = true;
              break;
            case cc.Layout.AxisDirection.VERTICAL:
              var _hiC = _gFk.content.height - _gFk._topGap - _gFk._bottomGap;
              _gFk._colLineNum = Math.floor((_hiC + _gFk._lineGap) / (_gFk._itemSize.height + _gFk._lineGap));
              _gFk._sizeType = false;
          }
      }
    }
  };
  _ctor.prototype.checkInited = function (p1) {
    undefined === p1 && (p1 = true);
    return !!this._inited || (p1 && cc.error("List initialization not completed!"), false);
  };
  _ctor.prototype._resizeContent = function () {
    var _htU;
    var _hup = this;
    switch (_hup._align) {
      case cc.Layout.Type.HORIZONTAL:
        if (_hup._customSize) {
          var _hxg = _hup._getFixedSize(null);
          _htU = _hup._leftGap + _hxg.val + _hup._itemSize.width * (_hup._numItems - _hxg.count) + _hup._columnGap * (_hup._numItems - 1) + _hup._rightGap;
        } else {
          _htU = _hup._leftGap + _hup._itemSize.width * _hup._numItems + _hup._columnGap * (_hup._numItems - 1) + _hup._rightGap;
        }
        break;
      case cc.Layout.Type.VERTICAL:
        if (_hup._customSize) {
          _hxg = _hup._getFixedSize(null);
          _htU = _hup._topGap + _hxg.val + _hup._itemSize.height * (_hup._numItems - _hxg.count) + _hup._lineGap * (_hup._numItems - 1) + _hup._bottomGap;
        } else {
          _htU = _hup._topGap + _hup._itemSize.height * _hup._numItems + _hup._lineGap * (_hup._numItems - 1) + _hup._bottomGap;
        }
        break;
      case cc.Layout.Type.GRID:
        _hup.lackCenter && (_hup.lackCenter = false);
        switch (_hup._startAxis) {
          case cc.Layout.AxisDirection.HORIZONTAL:
            var _hUG = Math.ceil(_hup._numItems / _hup._colLineNum);
            _htU = _hup._topGap + _hup._itemSize.height * _hUG + _hup._lineGap * (_hUG - 1) + _hup._bottomGap;
            break;
          case cc.Layout.AxisDirection.VERTICAL:
            var _iaA = Math.ceil(_hup._numItems / _hup._colLineNum);
            _htU = _hup._leftGap + _hup._itemSize.width * _iaA + _hup._columnGap * (_iaA - 1) + _hup._rightGap;
        }
    }
    var _ifn = _hup.content.getComponent(cc.Layout);
    _ifn && (_ifn.enabled = false);
    _hup._allItemSize = _htU;
    _hup._allItemSizeNoEdge = _hup._allItemSize - (_hup._sizeType ? _hup._topGap + _hup._bottomGap : _hup._leftGap + _hup._rightGap);
    if (_hup.cyclic) {
      var _imh = _hup._sizeType ? _hup.node.height : _hup.node.width;
      _hup._cyclicPos1 = 0;
      _imh -= _hup._cyclicPos1;
      _hup._cyclicNum = Math.ceil(_imh / _hup._allItemSizeNoEdge) + 1;
      var _irg = _hup._sizeType ? _hup._lineGap : _hup._columnGap;
      _hup._cyclicPos2 = _hup._cyclicPos1 + _hup._allItemSizeNoEdge + _irg;
      _hup._cyclicAllItemSize = _hup._allItemSize + _hup._allItemSizeNoEdge * (_hup._cyclicNum - 1) + _irg * (_hup._cyclicNum - 1);
      _hup._cycilcAllItemSizeNoEdge = _hup._allItemSizeNoEdge * _hup._cyclicNum;
      _hup._cycilcAllItemSizeNoEdge += _irg * (_hup._cyclicNum - 1);
    }
    _hup._lack = !_hup.cyclic && _hup._allItemSize < (_hup._sizeType ? _hup.node.height : _hup.node.width);
    var _iEl = _hup._lack && _hup.lackCenter || !_hup.lackSlide ? .1 : 0;
    var _iGd = _hup._lack ? (_hup._sizeType ? _hup.node.height : _hup.node.width) - _iEl : _hup.cyclic ? _hup._cyclicAllItemSize : _hup._allItemSize;
    _iGd < 0 && (_iGd = 0);
    if (_hup._sizeType) {
      _hup.content.height = _iGd;
    } else {
      _hup.content.width = _iGd;
    }
  };
  _ctor.prototype._onScrolling = function (p1) {
    undefined === p1 && (p1 = null);
    null == this.frameCount && (this.frameCount = this._updateRate);
    if (!this._forceUpdate && p1 && "scroll-ended" != p1.type && this.frameCount > 0) {
      this.frameCount--;
    } else {
      this.frameCount = this._updateRate;
      if (!this._aniDelRuning) {
        if (this.cyclic) {
          var _iWd = this.content.getPosition();
          _iWd = this._sizeType ? _iWd.y : _iWd.x;
          var _iYx = this._allItemSizeNoEdge + (this._sizeType ? this._lineGap : this._columnGap);
          var _jaz = this._sizeType ? cc.v2(0, _iYx) : cc.v2(_iYx, 0);
          switch (this._alignCalcType) {
            case 1:
              if (_iWd > -this._cyclicPos1) {
                this.content.x = -this._cyclicPos2;
                this._scrollView.isAutoScrolling() && (this._scrollView._autoScrollStartPosition = this._scrollView._autoScrollStartPosition.sub(_jaz));
              } else if (_iWd < -this._cyclicPos2) {
                this.content.x = -this._cyclicPos1, this._scrollView.isAutoScrolling() && (this._scrollView._autoScrollStartPosition = this._scrollView._autoScrollStartPosition.add(_jaz));
              }
              break;
            case 2:
              if (_iWd < this._cyclicPos1) {
                this.content.x = this._cyclicPos2;
                this._scrollView.isAutoScrolling() && (this._scrollView._autoScrollStartPosition = this._scrollView._autoScrollStartPosition.add(_jaz));
              } else if (_iWd > this._cyclicPos2) {
                this.content.x = this._cyclicPos1, this._scrollView.isAutoScrolling() && (this._scrollView._autoScrollStartPosition = this._scrollView._autoScrollStartPosition.sub(_jaz));
              }
              break;
            case 3:
              if (_iWd < this._cyclicPos1) {
                this.content.y = this._cyclicPos2;
                this._scrollView.isAutoScrolling() && (this._scrollView._autoScrollStartPosition = this._scrollView._autoScrollStartPosition.add(_jaz));
              } else if (_iWd > this._cyclicPos2) {
                this.content.y = this._cyclicPos1, this._scrollView.isAutoScrolling() && (this._scrollView._autoScrollStartPosition = this._scrollView._autoScrollStartPosition.sub(_jaz));
              }
              break;
            case 4:
              if (_iWd > -this._cyclicPos1) {
                this.content.y = -this._cyclicPos2;
                this._scrollView.isAutoScrolling() && (this._scrollView._autoScrollStartPosition = this._scrollView._autoScrollStartPosition.sub(_jaz));
              } else if (_iWd < -this._cyclicPos2) {
                this.content.y = -this._cyclicPos1, this._scrollView.isAutoScrolling() && (this._scrollView._autoScrollStartPosition = this._scrollView._autoScrollStartPosition.add(_jaz));
              }
          }
        }
        var _jVX;
        var _jWw;
        var _jWV;
        var _jXu;
        this._calcViewPos();
        if (this._sizeType) {
          _jVX = this.viewTop;
          _jWV = this.viewBottom;
        } else {
          _jWw = this.viewRight;
          _jXu = this.viewLeft;
        }
        if (this._virtual) {
          this.displayData = [];
          var _keb = undefined;
          var _keO = 0;
          var _kft = this._numItems - 1;
          if (this._customSize) {
            for (var _khg = false; _keO <= _kft && !_khg; _keO++) {
              _keb = this._calcItemPos(_keO);
              switch (this._align) {
                case cc.Layout.Type.HORIZONTAL:
                  if (_keb.right >= _jXu && _keb.left <= _jWw) {
                    this.displayData.push(_keb);
                  } else {
                    0 != _keO && this.displayData.length > 0 && (_khg = true);
                  }
                  break;
                case cc.Layout.Type.VERTICAL:
                  if (_keb.bottom <= _jVX && _keb.top >= _jWV) {
                    this.displayData.push(_keb);
                  } else {
                    0 != _keO && this.displayData.length > 0 && (_khg = true);
                  }
                  break;
                case cc.Layout.Type.GRID:
                  switch (this._startAxis) {
                    case cc.Layout.AxisDirection.HORIZONTAL:
                      if (_keb.bottom <= _jVX && _keb.top >= _jWV) {
                        this.displayData.push(_keb);
                      } else {
                        0 != _keO && this.displayData.length > 0 && (_khg = true);
                      }
                      break;
                    case cc.Layout.AxisDirection.VERTICAL:
                      if (_keb.right >= _jXu && _keb.left <= _jWw) {
                        this.displayData.push(_keb);
                      } else {
                        0 != _keO && this.displayData.length > 0 && (_khg = true);
                      }
                  }
              }
            }
          } else {
            var _kQC = this._itemSize.width + this._columnGap;
            var _kRU = this._itemSize.height + this._lineGap;
            switch (this._alignCalcType) {
              case 1:
                _keO = (_jXu - this._leftGap) / _kQC;
                _kft = (_jWw - this._leftGap) / _kQC;
                break;
              case 2:
                _keO = (-_jWw - this._rightGap) / _kQC;
                _kft = (-_jXu - this._rightGap) / _kQC;
                break;
              case 3:
                _keO = (-_jVX - this._topGap) / _kRU;
                _kft = (-_jWV - this._topGap) / _kRU;
                break;
              case 4:
                _keO = (_jWV - this._bottomGap) / _kRU;
                _kft = (_jVX - this._bottomGap) / _kRU;
            }
            _keO = Math.floor(_keO) * this._colLineNum;
            _kft = Math.ceil(_kft) * this._colLineNum;
            _keO < 0 && (_keO = 0);
            for (--_kft >= this._numItems && (_kft = this._numItems - 1); _keO <= _kft; _keO++) {
              this.displayData.push(this._calcItemPos(_keO));
            }
          }
          this._delRedundantItem();
          if (this.displayData.length <= 0 || !this._numItems) {
            return void (this._lastDisplayData = []);
          }
          this.firstListId = this.displayData[0].id;
          this.displayItemNum = this.displayData.length;
          var _lwf = this._lastDisplayData.length;
          var _lxl = this.displayItemNum != _lwf;
          if (_lxl) {
            this.frameByFrameRenderNum > 0 && this._lastDisplayData.sort(function (p2, p3) {
              return p2 - p3;
            });
            _lxl = this.firstListId != this._lastDisplayData[0] || this.displayData[this.displayItemNum - 1].id != this._lastDisplayData[_lwf - 1];
          }
          if (this._forceUpdate || _lxl) {
            if (this.frameByFrameRenderNum > 0) {
              if (this._numItems > 0) {
                if (this._updateDone) {
                  this._updateCounter = 0;
                } else {
                  this._doneAfterUpdate = true;
                }
                this._updateDone = false;
              } else {
                this._updateCounter = 0;
                this._updateDone = true;
              }
            } else {
              this._lastDisplayData = [];
              for (var _lQM = 0; _lQM < this.displayItemNum; _lQM++) {
                this._createOrUpdateItem(this.displayData[_lQM]);
              }
              this._forceUpdate = false;
            }
          }
          this._calcNearestItem();
        }
      }
    }
  };
  _ctor.prototype._calcViewPos = function () {
    var _lXM = this.content.getPosition();
    switch (this._alignCalcType) {
      case 1:
        this.elasticLeft = _lXM.x > 0 ? _lXM.x : 0;
        this.viewLeft = (_lXM.x < 0 ? -_lXM.x : 0) - this.elasticLeft;
        this.viewRight = this.viewLeft + this.node.width;
        this.elasticRight = this.viewRight > this.content.width ? Math.abs(this.viewRight - this.content.width) : 0;
        this.viewRight += this.elasticRight;
        break;
      case 2:
        this.elasticRight = _lXM.x < 0 ? -_lXM.x : 0;
        this.viewRight = (_lXM.x > 0 ? -_lXM.x : 0) + this.elasticRight;
        this.viewLeft = this.viewRight - this.node.width;
        this.elasticLeft = this.viewLeft < -this.content.width ? Math.abs(this.viewLeft + this.content.width) : 0;
        this.viewLeft -= this.elasticLeft;
        break;
      case 3:
        this.elasticTop = _lXM.y < 0 ? Math.abs(_lXM.y) : 0;
        this.viewTop = (_lXM.y > 0 ? -_lXM.y : 0) + this.elasticTop;
        this.viewBottom = this.viewTop - this.node.height;
        this.elasticBottom = this.viewBottom < -this.content.height ? Math.abs(this.viewBottom + this.content.height) : 0;
        this.viewBottom += this.elasticBottom;
        break;
      case 4:
        this.elasticBottom = _lXM.y > 0 ? Math.abs(_lXM.y) : 0;
        this.viewBottom = (_lXM.y < 0 ? -_lXM.y : 0) - this.elasticBottom;
        this.viewTop = this.viewBottom + this.node.height;
        this.elasticTop = this.viewTop > this.content.height ? Math.abs(this.viewTop - this.content.height) : 0;
        this.viewTop -= this.elasticTop;
    }
  };
  _ctor.prototype._calcItemPos = function (p1) {
    var _mGo;
    var _mGJ;
    var _mHe;
    var _mHz;
    var _mHU;
    var _mIp;
    var _mIK;
    var _mJf;
    switch (this._align) {
      case cc.Layout.Type.HORIZONTAL:
        switch (this._horizontalDir) {
          case cc.Layout.HorizontalDirection.LEFT_TO_RIGHT:
            if (this._customSize) {
              var _mNM = this._getFixedSize(p1);
              _mHU = this._leftGap + (this._itemSize.width + this._columnGap) * (p1 - _mNM.count) + (_mNM.val + this._columnGap * _mNM.count);
              _mGo = (_nYS = this._customSize[p1]) > 0 ? _nYS : this._itemSize.width;
            } else {
              _mHU = this._leftGap + (this._itemSize.width + this._columnGap) * p1;
              _mGo = this._itemSize.width;
            }
            if (this.lackCenter) {
              _mHU -= this._leftGap;
              _mHU += this.content.width / 2 - this._allItemSizeNoEdge / 2;
            }
            return {
              id: p1,
              left: _mHU,
              right: _mIp = _mHU + _mGo,
              x: _mHU + this._itemTmp.anchorX * _mGo,
              y: this._itemTmp.y
            };
          case cc.Layout.HorizontalDirection.RIGHT_TO_LEFT:
            if (this._customSize) {
              _mNM = this._getFixedSize(p1);
              _mIp = -this._rightGap - (this._itemSize.width + this._columnGap) * (p1 - _mNM.count) - (_mNM.val + this._columnGap * _mNM.count);
              _mGo = (_nYS = this._customSize[p1]) > 0 ? _nYS : this._itemSize.width;
            } else {
              _mIp = -this._rightGap - (this._itemSize.width + this._columnGap) * p1;
              _mGo = this._itemSize.width;
            }
            if (this.lackCenter) {
              _mIp += this._rightGap;
              _mIp -= this.content.width / 2 - this._allItemSizeNoEdge / 2;
            }
            return {
              id: p1,
              right: _mIp,
              left: _mHU = _mIp - _mGo,
              x: _mHU + this._itemTmp.anchorX * _mGo,
              y: this._itemTmp.y
            };
        }
        break;
      case cc.Layout.Type.VERTICAL:
        switch (this._verticalDir) {
          case cc.Layout.VerticalDirection.TOP_TO_BOTTOM:
            if (this._customSize) {
              _mNM = this._getFixedSize(p1);
              _mHe = -this._topGap - (this._itemSize.height + this._lineGap) * (p1 - _mNM.count) - (_mNM.val + this._lineGap * _mNM.count);
              _mGJ = (_nYS = this._customSize[p1]) > 0 ? _nYS : this._itemSize.height;
            } else {
              _mHe = -this._topGap - (this._itemSize.height + this._lineGap) * p1;
              _mGJ = this._itemSize.height;
            }
            if (this.lackCenter) {
              _mHe += this._topGap;
              _mHe -= this.content.height / 2 - this._allItemSizeNoEdge / 2;
            }
            return {
              id: p1,
              top: _mHe,
              bottom: _mHz = _mHe - _mGJ,
              x: this._itemTmp.x,
              y: _mHz + this._itemTmp.anchorY * _mGJ
            };
          case cc.Layout.VerticalDirection.BOTTOM_TO_TOP:
            var _nYS;
            if (this._customSize) {
              _mNM = this._getFixedSize(p1);
              _mHz = this._bottomGap + (this._itemSize.height + this._lineGap) * (p1 - _mNM.count) + (_mNM.val + this._lineGap * _mNM.count);
              _mGJ = (_nYS = this._customSize[p1]) > 0 ? _nYS : this._itemSize.height;
            } else {
              _mHz = this._bottomGap + (this._itemSize.height + this._lineGap) * p1;
              _mGJ = this._itemSize.height;
            }
            if (this.lackCenter) {
              _mHz -= this._bottomGap;
              _mHz += this.content.height / 2 - this._allItemSizeNoEdge / 2;
            }
            return {
              id: p1,
              top: _mHe = _mHz + _mGJ,
              bottom: _mHz,
              x: this._itemTmp.x,
              y: _mHz + this._itemTmp.anchorY * _mGJ
            };
        }
      case cc.Layout.Type.GRID:
        var _otL = Math.floor(p1 / this._colLineNum);
        switch (this._startAxis) {
          case cc.Layout.AxisDirection.HORIZONTAL:
            switch (this._verticalDir) {
              case cc.Layout.VerticalDirection.TOP_TO_BOTTOM:
                _mJf = (_mHz = (_mHe = -this._topGap - (this._itemSize.height + this._lineGap) * _otL) - this._itemSize.height) + this._itemTmp.anchorY * this._itemSize.height;
                break;
              case cc.Layout.VerticalDirection.BOTTOM_TO_TOP:
                _mHe = (_mHz = this._bottomGap + (this._itemSize.height + this._lineGap) * _otL) + this._itemSize.height;
                _mJf = _mHz + this._itemTmp.anchorY * this._itemSize.height;
            }
            _mIK = this._leftGap + p1 % this._colLineNum * (this._itemSize.width + this._columnGap);
            switch (this._horizontalDir) {
              case cc.Layout.HorizontalDirection.LEFT_TO_RIGHT:
                _mIK += this._itemTmp.anchorX * this._itemSize.width;
                _mIK -= this.content.anchorX * this.content.width;
                break;
              case cc.Layout.HorizontalDirection.RIGHT_TO_LEFT:
                _mIK += (1 - this._itemTmp.anchorX) * this._itemSize.width;
                _mIK -= (1 - this.content.anchorX) * this.content.width;
                _mIK *= -1;
            }
            return {
              id: p1,
              top: _mHe,
              bottom: _mHz,
              x: _mIK,
              y: _mJf
            };
          case cc.Layout.AxisDirection.VERTICAL:
            switch (this._horizontalDir) {
              case cc.Layout.HorizontalDirection.LEFT_TO_RIGHT:
                _mIp = (_mHU = this._leftGap + (this._itemSize.width + this._columnGap) * _otL) + this._itemSize.width;
                _mIK = _mHU + this._itemTmp.anchorX * this._itemSize.width;
                _mIK -= this.content.anchorX * this.content.width;
                break;
              case cc.Layout.HorizontalDirection.RIGHT_TO_LEFT:
                _mIK = (_mHU = (_mIp = -this._rightGap - (this._itemSize.width + this._columnGap) * _otL) - this._itemSize.width) + this._itemTmp.anchorX * this._itemSize.width;
                _mIK += (1 - this.content.anchorX) * this.content.width;
            }
            _mJf = -this._topGap - p1 % this._colLineNum * (this._itemSize.height + this._lineGap);
            switch (this._verticalDir) {
              case cc.Layout.VerticalDirection.TOP_TO_BOTTOM:
                _mJf -= (1 - this._itemTmp.anchorY) * this._itemSize.height;
                _mJf += (1 - this.content.anchorY) * this.content.height;
                break;
              case cc.Layout.VerticalDirection.BOTTOM_TO_TOP:
                _mJf -= this._itemTmp.anchorY * this._itemSize.height;
                _mJf += this.content.anchorY * this.content.height;
                _mJf *= -1;
            }
            return {
              id: p1,
              left: _mHU,
              right: _mIp,
              x: _mIK,
              y: _mJf
            };
        }
    }
  };
  _ctor.prototype._calcExistItemPos = function (p1) {
    var _pIR = this.getItemByListId(p1);
    if (!_pIR) {
      return null;
    }
    var _pKV = {
      id: p1,
      x: _pIR.x,
      y: _pIR.y
    };
    if (this._sizeType) {
      _pKV.top = _pIR.y + _pIR.height * (1 - _pIR.anchorY);
      _pKV.bottom = _pIR.y - _pIR.height * _pIR.anchorY;
    } else {
      _pKV.left = _pIR.x - _pIR.width * _pIR.anchorX;
      _pKV.right = _pIR.x + _pIR.width * (1 - _pIR.anchorX);
    }
    return _pKV;
  };
  _ctor.prototype.getItemPos = function (p1) {
    if (this._virtual) {
      return this._calcItemPos(p1);
    } else {
      if (this.frameByFrameRenderNum) {
        return this._calcItemPos(p1);
      } else {
        return this._calcExistItemPos(p1);
      }
    }
  };
  _ctor.prototype._getFixedSize = function (p1) {
    if (!this._customSize) {
      return null;
    }
    null == p1 && (p1 = this._numItems);
    var _qew = 0;
    var _qeV = 0;
    for (var _qfz in this._customSize) {
      if (parseInt(_qfz) < p1) {
        _qew += this._customSize[_qfz];
        _qeV++;
      }
    }
    return {
      val: _qew,
      count: _qeV
    };
  };
  _ctor.prototype._onScrollBegan = function () {
    this._beganPos = this._sizeType ? this.viewTop : this.viewLeft;
  };
  _ctor.prototype._onScrollEnded = function () {
    var _qoh = this;
    _qoh.curScrollIsTouch = false;
    if (null != _qoh.scrollToListId) {
      var _qqv = _qoh.getItemByListId(_qoh.scrollToListId);
      _qoh.scrollToListId = null;
      _qqv && cc.tween(_qqv).to(.1, {
        scale: 1.06
      }).to(.1, {
        scale: 1
      }).start();
    }
    _qoh._onScrolling();
    if (_qoh._slideMode != _0x5e99d3.ADHERING || _qoh.adhering) {
      if (_qoh._slideMode == _0x5e99d3.PAGE) {
        if (null != _qoh._beganPos && _qoh.curScrollIsTouch) {
          this._pageAdhere();
        } else {
          _qoh.adhere();
        }
      }
    } else {
      _qoh.adhere();
    }
  };
  _ctor.prototype._onTouchStart = function (p1, p2) {
    if (!this._scrollView.hasNestedViewGroup(p1, p2) && (this.curScrollIsTouch = true, p1.eventPhase !== cc.Event.AT_TARGET || p1.target !== this.node)) {
      for (var _qIi = p1.target; null == _qIi._listId && _qIi.parent;) {
        _qIi = _qIi.parent;
      }
      this._scrollItem = null != _qIi._listId ? _qIi : p1.target;
    }
  };
  _ctor.prototype._onTouchUp = function () {
    var _qNN = this;
    _qNN._scrollPos = null;
    if (_qNN._slideMode == _0x5e99d3.ADHERING) {
      this.adhering && (this._adheringBarrier = true);
      _qNN.adhere();
    } else if (_qNN._slideMode == _0x5e99d3.PAGE) {
      if (null != _qNN._beganPos) {
        this._pageAdhere();
      } else {
        _qNN.adhere();
      }
    }
    this._scrollItem = null;
  };
  _ctor.prototype._onTouchCancelled = function (p1, p2) {
    var _qXK = this;
    if (!(_qXK._scrollView.hasNestedViewGroup(p1, p2) || p1.simulate)) {
      _qXK._scrollPos = null;
      if (_qXK._slideMode == _0x5e99d3.ADHERING) {
        _qXK.adhering && (_qXK._adheringBarrier = true), _qXK.adhere();
      } else {
        _qXK._slideMode == _0x5e99d3.PAGE && (null != _qXK._beganPos ? _qXK._pageAdhere() : _qXK.adhere());
      }
      this._scrollItem = null;
    }
  };
  _ctor.prototype._onSizeChanged = function () {
    this.checkInited(false) && this._onScrolling();
  };
  _ctor.prototype._onItemAdaptive = function (p1) {
    if (!this._sizeType && p1.width != this._itemSize.width || this._sizeType && p1.height != this._itemSize.height) {
      this._customSize || (this._customSize = {});
      var _roP = this._sizeType ? p1.height : p1.width;
      if (this._customSize[p1._listId] != _roP) {
        this._customSize[p1._listId] = _roP;
        this._resizeContent();
        this.updateAll();
        if (null != this._scrollToListId) {
          this._scrollPos = null, this.unschedule(this._scrollToSo), this.scrollTo(this._scrollToListId, Math.max(0, this._scrollToEndTime - new Date().getTime() / 1e3));
        }
      }
    }
  };
  _ctor.prototype._pageAdhere = function () {
    var _rzK = this;
    if (_rzK.cyclic || !(_rzK.elasticTop > 0 || _rzK.elasticRight > 0 || _rzK.elasticBottom > 0 || _rzK.elasticLeft > 0)) {
      var _rDj = _rzK._sizeType ? _rzK.viewTop : _rzK.viewLeft;
      var _rER = (_rzK._sizeType ? _rzK.node.height : _rzK.node.width) * _rzK.pageDistance;
      if (Math.abs(_rzK._beganPos - _rDj) > _rER) {
        switch (_rzK._alignCalcType) {
          case 1:
          case 4:
            if (_rzK._beganPos > _rDj) {
              _rzK.prePage(.5);
            } else {
              _rzK.nextPage(.5);
            }
            break;
          case 2:
          case 3:
            if (_rzK._beganPos < _rDj) {
              _rzK.prePage(.5);
            } else {
              _rzK.nextPage(.5);
            }
        }
      } else {
        _rzK.elasticTop <= 0 && _rzK.elasticRight <= 0 && _rzK.elasticBottom <= 0 && _rzK.elasticLeft <= 0 && _rzK.adhere();
      }
      _rzK._beganPos = null;
    }
  };
  _ctor.prototype.adhere = function () {
    var _rXt = this;
    if (_rXt.checkInited() && !(_rXt.elasticTop > 0 || _rXt.elasticRight > 0 || _rXt.elasticBottom > 0 || _rXt.elasticLeft > 0)) {
      _rXt.adhering = true;
      _rXt._calcNearestItem();
      var _scm = (_rXt._sizeType ? _rXt._topGap : _rXt._leftGap) / (_rXt._sizeType ? _rXt.node.height : _rXt.node.width);
      _rXt.scrollTo(_rXt.nearestListId, .7, _scm);
    }
  };
  _ctor.prototype.update = function () {
    if (!(this.frameByFrameRenderNum <= 0 || this._updateDone)) {
      if (this._virtual) {
        var _sjC = this._updateCounter + this.frameByFrameRenderNum > this.displayItemNum ? this.displayItemNum : this._updateCounter + this.frameByFrameRenderNum;
        for (var _smW = this._updateCounter; _smW < _sjC; _smW++) {
          var _soF = this.displayData[_smW];
          _soF && this._createOrUpdateItem(_soF);
        }
        if (this._updateCounter >= this.displayItemNum - 1) {
          if (this._doneAfterUpdate) {
            this._updateCounter = 0;
            this._updateDone = false;
            this._doneAfterUpdate = false;
          } else {
            this._updateDone = true;
            this._delRedundantItem();
            this._forceUpdate = false;
            this._calcNearestItem();
            this.slideMode == _0x5e99d3.PAGE && (this.curPageNum = this.nearestListId);
          }
        } else {
          this._updateCounter += this.frameByFrameRenderNum;
        }
      } else if (this._updateCounter < this._numItems) {
        _sjC = this._updateCounter + this.frameByFrameRenderNum > this._numItems ? this._numItems : this._updateCounter + this.frameByFrameRenderNum;
        for (_smW = this._updateCounter; _smW < _sjC; _smW++) {
          this._createOrUpdateItem2(_smW);
        }
        this._updateCounter += this.frameByFrameRenderNum;
      } else {
        this._updateDone = true;
        this._calcNearestItem();
        this.slideMode == _0x5e99d3.PAGE && (this.curPageNum = this.nearestListId);
      }
    }
  };
  _ctor.prototype._createOrUpdateItem = function (p1) {
    var _sPZ = this.getItemByListId(p1.id);
    if (_sPZ) {
      if (this._forceUpdate && this.renderEvent) {
        _sPZ.setPosition(cc.v2(p1.x, p1.y));
        this._resetItemSize(_sPZ);
        this.renderEvent && cc.Component.EventHandler.emitEvents([this.renderEvent], _sPZ, p1.id % this._actualNumItems);
      }
    } else {
      var _sXO = this._pool.size() > 0;
      _sPZ = _sXO ? this._pool.get() : cc.instantiate(this._itemTmp);
      if (!(_sXO && cc.isValid(_sPZ))) {
        _sPZ = cc.instantiate(this._itemTmp);
        _sXO = false;
      }
      if (_sPZ._listId != p1.id) {
        _sPZ._listId = p1.id;
        _sPZ.setContentSize(this._itemSize);
      }
      _sPZ.setPosition(cc.v2(p1.x, p1.y));
      this._resetItemSize(_sPZ);
      this.content.addChild(_sPZ);
      if (_sXO && this._needUpdateWidget) {
        var _tjS = _sPZ.getComponent(cc.Widget);
        _tjS && _tjS.updateAlignment();
      }
      _sPZ.zIndex = p1.id;
      var _tmY = _sPZ.getComponent($9ListItem.default);
      _sPZ.listItem = _tmY;
      if (_tmY) {
        _tmY.listId = p1.id;
        _tmY.list = this;
        _tmY._registerEvent();
      }
      this.renderEvent && cc.Component.EventHandler.emitEvents([this.renderEvent], _sPZ, p1.id % this._actualNumItems);
    }
    this._resetItemSize(_sPZ);
    this._updateListItem(_sPZ.listItem);
    this._lastDisplayData.indexOf(p1.id) < 0 && this._lastDisplayData.push(p1.id);
  };
  _ctor.prototype._createOrUpdateItem2 = function (p1) {
    var _tzG;
    var _tAb = this.content.children[p1];
    if (_tAb) {
      if (this._forceUpdate && this.renderEvent) {
        _tAb._listId = p1, _tzG && (_tzG.listId = p1), this.renderEvent && cc.Component.EventHandler.emitEvents([this.renderEvent], _tAb, p1 % this._actualNumItems);
      }
    } else {
      (_tAb = cc.instantiate(this._itemTmp))._listId = p1;
      this.content.addChild(_tAb);
      _tzG = _tAb.getComponent($9ListItem.default);
      _tAb.listItem = _tzG;
      if (_tzG) {
        _tzG.listId = p1, _tzG.list = this, _tzG._registerEvent();
      }
      this.renderEvent && cc.Component.EventHandler.emitEvents([this.renderEvent], _tAb, p1 % this._actualNumItems);
    }
    this._updateListItem(_tzG);
    this._lastDisplayData.indexOf(p1) < 0 && this._lastDisplayData.push(p1);
  };
  _ctor.prototype._updateListItem = function (p1) {
    if (p1 && this.selectedMode > _0x2b9653.NONE) {
      var _tVz = p1.node;
      switch (this.selectedMode) {
        case _0x2b9653.SINGLE:
          p1.selected = this.selectedId == _tVz._listId;
          break;
        case _0x2b9653.MULT:
          p1.selected = this.multSelected.indexOf(_tVz._listId) >= 0;
      }
    }
  };
  _ctor.prototype._resetItemSize = function () {};
  _ctor.prototype._updateItemPos = function (p1) {
    var _ueq = isNaN(p1) ? p1 : this.getItemByListId(p1);
    var _ufY = this.getItemPos(_ueq._listId);
    _ueq.setPosition(_ufY.x, _ufY.y);
  };
  _ctor.prototype.setMultSelected = function (p1, p2) {
    var _ujM = this;
    if (_ujM.checkInited()) {
      Array.isArray(p1) || (p1 = [p1]);
      if (null == p2) {
        _ujM.multSelected = p1;
      } else {
        var _uog = undefined;
        var _uoR = undefined;
        if (p2) {
          for (var _uqk = p1.length - 1; _uqk >= 0; _uqk--) {
            _uog = p1[_uqk];
            (_uoR = _ujM.multSelected.indexOf(_uog)) < 0 && _ujM.multSelected.push(_uog);
          }
        } else {
          for (_uqk = p1.length - 1; _uqk >= 0; _uqk--) {
            _uog = p1[_uqk];
            (_uoR = _ujM.multSelected.indexOf(_uog)) >= 0 && _ujM.multSelected.splice(_uoR, 1);
          }
        }
      }
      _ujM._forceUpdate = true;
      _ujM._onScrolling();
    }
  };
  _ctor.prototype.getMultSelected = function () {
    return this.multSelected;
  };
  _ctor.prototype.hasMultSelected = function (p1) {
    return this.multSelected && this.multSelected.indexOf(p1) >= 0;
  };
  _ctor.prototype.updateItem = function (p1) {
    if (this.checkInited()) {
      Array.isArray(p1) || (p1 = [p1]);
      var _uKv = 0;
      for (var _uLb = p1.length; _uKv < _uLb; _uKv++) {
        var _uMF = p1[_uKv];
        var _uNB = this.getItemByListId(_uMF);
        _uNB && cc.Component.EventHandler.emitEvents([this.renderEvent], _uNB, _uMF % this._actualNumItems);
      }
    }
  };
  _ctor.prototype.updateAll = function () {
    this.checkInited() && (this.numItems = this.numItems);
  };
  _ctor.prototype.getItemByListId = function (p1) {
    if (this.content) {
      for (var _uVH = this.content.childrenCount - 1; _uVH >= 0; _uVH--) {
        var _uXs = this.content.children[_uVH];
        if (_uXs._listId == p1) {
          return _uXs;
        }
      }
    }
  };
  _ctor.prototype._getOutsideItem = function () {
    var _vbL;
    var _vcg = [];
    for (var _vcL = this.content.childrenCount - 1; _vcL >= 0; _vcL--) {
      _vbL = this.content.children[_vcL];
      this.displayData.find(function (p1) {
        return p1.id == _vbL._listId;
      }) || _vcg.push(_vbL);
    }
    return _vcg;
  };
  _ctor.prototype._delRedundantItem = function () {
    if (this._virtual) {
      var _vkG = this._getOutsideItem();
      for (var _vlH = _vkG.length - 1; _vlH >= 0; _vlH--) {
        var _vni = _vkG[_vlH];
        if (!this._scrollItem || _vni._listId != this._scrollItem._listId) {
          _vni.isCached = true;
          this._pool.put(_vni);
          for (var _vrr = this._lastDisplayData.length - 1; _vrr >= 0; _vrr--) {
            if (this._lastDisplayData[_vrr] == _vni._listId) {
              this._lastDisplayData.splice(_vrr, 1);
              break;
            }
          }
        }
      }
    } else {
      for (; this.content.childrenCount > this._numItems;) {
        this._delSingleItem(this.content.children[this.content.childrenCount - 1]);
      }
    }
  };
  _ctor.prototype._delSingleItem = function (p1) {
    p1.removeFromParent();
    p1.destroy && p1.destroy();
    p1 = null;
  };
  _ctor.prototype.aniDelItem = function (p1, p2, p3) {
    var _vFK = this;
    if (!_vFK.checkInited() || _vFK.cyclic || !_vFK._virtual) {
      return cc.error("This function is not allowed to be called!");
    }
    if (!p2) {
      return cc.error("CallFunc are not allowed to be NULL, You need to delete the corresponding index in the data array in the CallFunc!");
    }
    if (_vFK._aniDelRuning) {
      return cc.warn("Please wait for the current deletion to finish!");
    }
    var _vOZ;
    var _vPu = _vFK.getItemByListId(p1);
    if (_vPu) {
      _vOZ = _vPu.getComponent($9ListItem.default);
      _vFK._aniDelRuning = true;
      _vFK._aniDelCB = p2;
      _vFK._aniDelItem = _vPu;
      _vFK._aniDelBeforePos = _vPu.position;
      _vFK._aniDelBeforeScale = _vPu.scale;
      var _vWP = _vFK.displayData[_vFK.displayData.length - 1].id;
      var _vYv = _vOZ.selected;
      _vOZ.showAni(p3, function () {
        var _wao;
        var _waN;
        var _wbm;
        _vWP < _vFK._numItems - 2 && (_wao = _vWP + 1);
        if (null != _wao) {
          var _wdW = _vFK._calcItemPos(_wao);
          _vFK.displayData.push(_wdW);
          if (_vFK._virtual) {
            _vFK._createOrUpdateItem(_wdW);
          } else {
            _vFK._createOrUpdateItem2(_wao);
          }
        } else {
          _vFK._numItems--;
        }
        if (_vFK.selectedMode == _0x2b9653.SINGLE) {
          if (_vYv) {
            _vFK._selectedId = -1;
          } else {
            _vFK._selectedId - 1 >= 0 && _vFK._selectedId--;
          }
        } else if (_vFK.selectedMode == _0x2b9653.MULT && _vFK.multSelected.length) {
          var _wrx = _vFK.multSelected.indexOf(p1);
          _wrx >= 0 && _vFK.multSelected.splice(_wrx, 1);
          for (var _wus = _vFK.multSelected.length - 1; _wus >= 0; _wus--) {
            (_wCP = _vFK.multSelected[_wus]) >= p1 && _vFK.multSelected[_wus]--;
          }
        }
        if (_vFK._customSize) {
          _vFK._customSize[p1] && delete _vFK._customSize[p1];
          var _wBr = {};
          var _wBX = undefined;
          for (var _wCP in _vFK._customSize) {
            _wBX = _vFK._customSize[_wCP];
            var _wFb = parseInt(_wCP);
            _wBr[_wFb - (_wFb >= p1 ? 1 : 0)] = _wBX;
          }
          _vFK._customSize = _wBr;
        }
        for (_wus = null != _wao ? _wao : _vWP; _wus >= p1 + 1; _wus--) {
          if (_vPu = _vFK.getItemByListId(_wus)) {
            var _wMz = _vFK._calcItemPos(_wus - 1);
            _waN = cc.tween(_vPu).to(.2333, {
              position: cc.v2(_wMz.x, _wMz.y)
            });
            if (_wus <= p1 + 1) {
              _wbm = true;
              _waN.call(function () {
                _vFK._aniDelRuning = false;
                p2(p1);
                delete _vFK._aniDelCB;
              });
            }
            _waN.start();
          }
        }
        if (!_wbm) {
          _vFK._aniDelRuning = false;
          p2(p1);
          _vFK._aniDelCB = null;
        }
      }, true);
    } else {
      p2(p1);
    }
  };
  _ctor.prototype.scrollTo = function (p1, p2, p3, p4) {
    undefined === p2 && (p2 = .5);
    undefined === p3 && (p3 = null);
    undefined === p4 && (p4 = false);
    var _xgz = this;
    if (_xgz.checkInited(false)) {
      if (null == p2) {
        p2 = .5;
      } else {
        p2 < 0 && (p2 = 0);
      }
      if (p1 < 0) {
        p1 = 0;
      } else {
        p1 >= _xgz._numItems && (p1 = _xgz._numItems - 1);
      }
      !_xgz._virtual && _xgz._layout && _xgz._layout.enabled && _xgz._layout.updateLayout();
      var _xpG;
      var _xqd;
      var _xqA = _xgz.getItemPos(p1);
      if (!_xqA) {
        return false;
      }
      switch (_xgz._alignCalcType) {
        case 1:
          _xpG = _xqA.left;
          _xpG -= null != p3 ? _xgz.node.width * p3 : _xgz._leftGap;
          _xqA = cc.v2(_xpG, 0);
          break;
        case 2:
          _xpG = _xqA.right - _xgz.node.width;
          _xpG += null != p3 ? _xgz.node.width * p3 : _xgz._rightGap;
          _xqA = cc.v2(_xpG + _xgz.content.width, 0);
          break;
        case 3:
          _xqd = _xqA.top;
          _xqd += null != p3 ? _xgz.node.height * p3 : _xgz._topGap;
          _xqA = cc.v2(0, -_xqd);
          break;
        case 4:
          _xqd = _xqA.bottom + _xgz.node.height;
          _xqd -= null != p3 ? _xgz.node.height * p3 : _xgz._bottomGap;
          _xqA = cc.v2(0, -_xqd + _xgz.content.height);
      }
      var _xMq = _xgz.content.getPosition();
      _xMq = Math.abs(_xgz._sizeType ? _xMq.y : _xMq.x);
      var _xOU = _xgz._sizeType ? _xqA.y : _xqA.x;
      if (Math.abs((null != _xgz._scrollPos ? _xgz._scrollPos : _xMq) - _xOU) > .5) {
        _xgz._scrollView.scrollToOffset(_xqA, p2);
        _xgz._scrollToListId = p1;
        _xgz._scrollToEndTime = new Date().getTime() / 1e3 + p2;
        _xgz._scrollToSo = _xgz.scheduleOnce(function () {
          _xgz._adheringBarrier || (_xgz.adhering = _xgz._adheringBarrier = false);
          _xgz._scrollPos = _xgz._scrollToListId = _xgz._scrollToEndTime = _xgz._scrollToSo = null;
          if (p4) {
            var _ycl = _xgz.getItemByListId(p1);
            _ycl && cc.tween(_ycl).to(.1, {
              scale: 1.05
            }).to(.1, {
              scale: 1
            }).start();
          }
        }, p2 + .1);
        p2 <= 0 && _xgz._onScrolling();
      }
    }
  };
  _ctor.prototype._calcNearestItem = function () {
    var _yjU;
    var _ykp;
    var _ykK;
    var _ylf;
    var _ylA;
    var _ylV;
    var _ymq = this;
    _ymq.nearestListId = null;
    _ymq._virtual && _ymq._calcViewPos();
    _ykK = _ymq.viewTop;
    _ylf = _ymq.viewRight;
    _ylA = _ymq.viewBottom;
    _ylV = _ymq.viewLeft;
    var _yrE = false;
    for (var _ysm = 0; _ysm < _ymq.content.childrenCount && !_yrE; _ysm += _ymq._colLineNum) {
      if (_yjU = _ymq._virtual ? _ymq.displayData[_ysm] : _ymq._calcExistItemPos(_ysm)) {
        _ykp = _ymq._sizeType ? (_yjU.top + _yjU.bottom) / 2 : _ykp = (_yjU.left + _yjU.right) / 2;
        switch (_ymq._alignCalcType) {
          case 1:
            if (_yjU.right >= _ylV) {
              _ymq.nearestListId = _yjU.id;
              _ylV > _ykp && (_ymq.nearestListId += _ymq._colLineNum);
              _yrE = true;
            }
            break;
          case 2:
            if (_yjU.left <= _ylf) {
              _ymq.nearestListId = _yjU.id;
              _ylf < _ykp && (_ymq.nearestListId += _ymq._colLineNum);
              _yrE = true;
            }
            break;
          case 3:
            if (_yjU.bottom <= _ykK) {
              _ymq.nearestListId = _yjU.id;
              _ykK < _ykp && (_ymq.nearestListId += _ymq._colLineNum);
              _yrE = true;
            }
            break;
          case 4:
            if (_yjU.top >= _ylA) {
              _ymq.nearestListId = _yjU.id;
              _ylA > _ykp && (_ymq.nearestListId += _ymq._colLineNum);
              _yrE = true;
            }
        }
      }
    }
    if ((_yjU = _ymq._virtual ? _ymq.displayData[_ymq.displayItemNum - 1] : _ymq._calcExistItemPos(_ymq._numItems - 1)) && _yjU.id == _ymq._numItems - 1) {
      _ykp = _ymq._sizeType ? (_yjU.top + _yjU.bottom) / 2 : _ykp = (_yjU.left + _yjU.right) / 2;
      switch (_ymq._alignCalcType) {
        case 1:
          _ylf > _ykp && (_ymq.nearestListId = _yjU.id);
          break;
        case 2:
          _ylV < _ykp && (_ymq.nearestListId = _yjU.id);
          break;
        case 3:
          _ylA < _ykp && (_ymq.nearestListId = _yjU.id);
          break;
        case 4:
          _ykK > _ykp && (_ymq.nearestListId = _yjU.id);
      }
    }
  };
  _ctor.prototype.prePage = function (p1) {
    undefined === p1 && (p1 = .5);
    this.checkInited() && this.skipPage(this.curPageNum - 1, p1);
  };
  _ctor.prototype.nextPage = function (p1) {
    undefined === p1 && (p1 = .5);
    this.checkInited() && this.skipPage(this.curPageNum + 1, p1);
  };
  _ctor.prototype.skipPage = function (p1, p2) {
    var _zvR = this;
    if (_zvR.checkInited()) {
      if (_zvR._slideMode != _0x5e99d3.PAGE) {
        return cc.error("This function is not allowed to be called, Must SlideMode = PAGE!");
      } else {
        return void (p1 < 0 || p1 >= _zvR._numItems || _zvR.curPageNum != p1 && (_zvR.curPageNum = p1, _zvR.pageChangeEvent && cc.Component.EventHandler.emitEvents([_zvR.pageChangeEvent], p1), _zvR.scrollTo(p1, p2)));
      }
    }
  };
  _ctor.prototype.calcCustomSize = function (p1) {
    var _zHN = this;
    if (_zHN.checkInited()) {
      if (!_zHN._itemTmp) {
        return cc.error("Unset template item!");
      }
      if (!_zHN.renderEvent) {
        return cc.error("Unset Render-Event!");
      }
      _zHN._customSize = {};
      var _zNy = cc.instantiate(_zHN._itemTmp);
      _zHN.content.addChild(_zNy);
      for (var _zPG = 0; _zPG < p1; _zPG++) {
        cc.Component.EventHandler.emitEvents([_zHN.renderEvent], _zNy, _zPG);
        _zNy.height == _zHN._itemSize.height && _zNy.width == _zHN._itemSize.width || (_zHN._customSize[_zPG] = _zHN._sizeType ? _zNy.height : _zNy.width);
      }
      Object.keys(_zHN._customSize).length || (_zHN._customSize = null);
      _zNy.removeFromParent();
      _zNy.destroy && _zNy.destroy();
      return _zHN._customSize;
    }
  };
  cc__decorate([ccp_property({
    type: cc.Enum(_0x481abb),
    // tooltip: false
  })], _ctor.prototype, "templateType", undefined);
  cc__decorate([ccp_property({
    type: cc.Node,
    // tooltip: false,
    visible() {
      return this.templateType == _0x481abb.NODE;
    }
  })], _ctor.prototype, "tmpNode", undefined);
  cc__decorate([ccp_property({
    type: cc.Prefab,
    // tooltip: false,
    visible() {
      return this.templateType == _0x481abb.PREFAB;
    }
  })], _ctor.prototype, "tmpPrefab", undefined);
  cc__decorate([ccp_property()], _ctor.prototype, "_slideMode", undefined);
  cc__decorate([ccp_property({
    type: cc.Enum(_0x5e99d3),
    // tooltip: false
  })], _ctor.prototype, "slideMode", null);
  cc__decorate([ccp_property({
    type: cc.Float,
    range: [0, 1, .1],
    // tooltip: false,
    slide: true,
    visible() {
      return this._slideMode == _0x5e99d3.PAGE;
    }
  })], _ctor.prototype, "pageDistance", undefined);
  cc__decorate([ccp_property({
    type: cc.Component.EventHandler,
    // tooltip: false,
    visible() {
      return this._slideMode == _0x5e99d3.PAGE;
    }
  })], _ctor.prototype, "pageChangeEvent", undefined);
  cc__decorate([ccp_property()], _ctor.prototype, "_virtual", undefined);
  cc__decorate([ccp_property({
    type: cc.Boolean,
    // tooltip: false
  })], _ctor.prototype, "virtual", null);
  cc__decorate([ccp_property({
    // tooltip: false,
    visible() {
      var _ADM = this.slideMode == _0x5e99d3.NORMAL;
      _ADM || (this.cyclic = false);
      return _ADM;
    }
  })], _ctor.prototype, "cyclic", undefined);
  cc__decorate([ccp_property({
    // tooltip: false,
    visible() {
      return this.virtual;
    }
  })], _ctor.prototype, "lackCenter", undefined);
  cc__decorate([ccp_property({
    // tooltip: false,
    visible() {
      var _ALN = this.virtual && !this.lackCenter;
      _ALN || (this.lackSlide = false);
      return _ALN;
    }
  })], _ctor.prototype, "lackSlide", undefined);
  cc__decorate([ccp_property({
    type: cc.Integer
  })], _ctor.prototype, "_updateRate", undefined);
  cc__decorate([ccp_property({
    type: cc.Integer,
    range: [0, 6, 1],
    // tooltip: false,
    slide: true
  })], _ctor.prototype, "updateRate", null);
  cc__decorate([ccp_property({
    type: cc.Integer,
    range: [0, 12, 1],
    // tooltip: false,
    slide: true
  })], _ctor.prototype, "frameByFrameRenderNum", undefined);
  cc__decorate([ccp_property({
    type: cc.Component.EventHandler,
    // tooltip: false
  })], _ctor.prototype, "renderEvent", undefined);
  cc__decorate([ccp_property({
    type: cc.Enum(_0x2b9653),
    // tooltip: false
  })], _ctor.prototype, "selectedMode", undefined);
  cc__decorate([ccp_property({
    // tooltip: false,
    visible() {
      return this.selectedMode == _0x2b9653.SINGLE;
    }
  })], _ctor.prototype, "repeatEventSingle", undefined);
  cc__decorate([ccp_property({
    type: cc.Component.EventHandler,
    // tooltip: false,
    visible() {
      return this.selectedMode > _0x2b9653.NONE;
    }
  })], _ctor.prototype, "selectedEvent", undefined);
  cc__decorate([ccp_property({
    serializable: false
  })], _ctor.prototype, "_numItems", undefined);
  return cc__decorate([ccp_ccclass, ccp_disallowMultiple(), ccp_menu("自定义组件/List"), ccp_requireComponent(cc.ScrollView), ccp_executionOrder(-5e3)], _ctor);
}(cc.Component);
exports.default = def_List;