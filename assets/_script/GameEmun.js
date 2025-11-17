Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.CollectType = exports.RankType = exports.GameProp = exports.GameStatus = exports.AdBtnStatus = undefined;
(function (p0) {
  p0[p0.None = 0] = "None";
  p0[p0.Ticket = 1] = "Ticket";
  p0[p0.Share = 2] = "Share";
  p0[p0.Ad = 3] = "Ad";
})(exports.AdBtnStatus || (exports.AdBtnStatus = {}));
(function (p0) {
  p0[p0.NONE = 0] = "NONE";
  p0[p0.READY = 1] = "READY";
  p0[p0.GAMING = 2] = "GAMING";
  p0[p0.MOVING = 3] = "MOVING";
  p0[p0.USING_PROP = 4] = "USING_PROP";
  p0[p0.LOSE = 5] = "LOSE";
  p0[p0.WIN = 6] = "WIN";
  p0[p0.PAUSE = 7] = "PAUSE";
  p0[p0.OVER = 8] = "OVER";
})(exports.GameStatus || (exports.GameStatus = {}));
(function (p0) {
  p0[p0.Shuffle = 0] = "Shuffle";
  p0[p0.Undo = 1] = "Undo";
  p0[p0.AddBottle = 2] = "AddBottle";
})(exports.GameProp || (exports.GameProp = {}));
(function (p0) {
  p0[p0.Friend = 0] = "Friend";
  p0[p0.Total = 1] = "Total";
  p0[p0.Province = 2] = "Province";
})(exports.RankType || (exports.RankType = {}));
(function (p0) {
  p0[p0.Drink = 0] = "Drink";
  p0[p0.Dessert = 1] = "Dessert";
})(exports.CollectType || (exports.CollectType = {}));