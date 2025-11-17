Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.Queue = undefined;
var exp_Queue = function () {
  function _ctor() {
    this.count = 0;
    this.lowestCount = 0;
    this.items = {};
  }
  _ctor.prototype.enqueue = function (p0) {
    this.items[this.count] = p0;
    this.count++;
  };
  _ctor.prototype.dequeue = function () {
    if (!this.isEmpty()) {
      var _kj = this.items[this.lowestCount];
      delete this.items[this.lowestCount];
      this.lowestCount++;
      return _kj;
    }
  };
  _ctor.prototype.peek = function () {
    if (!this.isEmpty()) {
      return this.items[this.lowestCount];
    }
  };
  _ctor.prototype.isEmpty = function () {
    return 0 === this.size();
  };
  _ctor.prototype.clear = function () {
    this.items = {};
    this.count = 0;
    this.lowestCount = 0;
  };
  _ctor.prototype.size = function () {
    return this.count - this.lowestCount;
  };
  _ctor.prototype.toString = function () {
    if (this.isEmpty()) {
      return "";
    }
    var _xU = "" + this.items[this.lowestCount];
    for (var _ze = this.lowestCount + 1; _ze < this.count; _ze++) {
      _xU = _xU + "," + this.items[_ze];
    }
    return _xU;
  };
  return _ctor;
}();
exports.Queue = exp_Queue;