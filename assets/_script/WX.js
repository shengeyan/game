Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.WX = undefined;
var _0x3d251b;
var $9GameConfig = require("GameConfig");
var $9GameData = require("GameData");
var $9GameEmun = require("GameEmun");
var $9GameUser = require("GameUser");
var $9GameDataManager = require("GameDataManager");
var $9AudioManager = require("AudioManager");
var $9SysData = require("SysData");
var $9EventManager = require("EventManager");
var $9SysEvent = require("SysEvent");
var $9ToastManager = require("ToastManager");
var $9HttpUtils = require("HttpUtils");
var $9RandomUtils = require("RandomUtils");
var $9TimeUtils = require("TimeUtils");
var $9PlatformConfig = require("PlatformConfig");
var $9PlatformManager = require("PlatformManager");
var $9WXBanner = require("WXBanner");
var $9WXInterstitial = require("WXInterstitial");
var $9WXRecorder = require("WXRecorder");
var $9WXRewardVideo = require("WXRewardVideo");
var _0x3097df = window.wx;
(function (p0) {
  p0.userInfo = "userInfo";
  p0.WxFriendInteraction = "WxFriendInteraction";
})(_0x3d251b || (_0x3d251b = {}));
var exp_WX = function () {
  function _ctor() {
    this.platformConfig = null;
    this.launchOptions = null;
    this.systemInfo = null;
    this.startTime = 0;
    this.networkType = null;
    this.gameClubButton = null;
    this.cloud = null;
    this.collection = null;
    this.openid = null;
    this.msgArr = [];
    this.msgSystemArr = [];
    this.collectionSceneArr = [1001, 1089];
    this._adScene = [1045, 1046, 1067, 1068, 1084, 1095, 1200, 1201, 1205, 1228, 1230, 1232, 1238];
    this.userInfoButton = null;
    this.shareFuncSource = "";
    this.shareSuccessCall = null;
    this.shareFailCall = null;
    this.cachedPromiseScope = {
      userInfo: null,
      WxFriendInteraction: null
    };
    this.scope = {
      userInfo: false,
      WxFriendInteraction: false
    };
    console.log("微信小游戏");
    this.openid = $9GameUser.GameUser.getInstance().openid;
  }
  _ctor.prototype.setClipboardData = function (p0) {
    _0x3097df.setClipboardData({
      data: p0,
      success() {
        _0x3097df.getClipboardData({
          success(p1) {
            console.log(p1.data);
          }
        });
      }
    });
  };
  _ctor.prototype.getClipboardData = function () {
    _0x3097df.getClipboardData({
      success(p0) {
        console.log(p0.data);
      }
    });
  };
  _ctor.prototype.addCommonUse = function () {};
  _ctor.prototype.addShortcut = function () {
    _0x3097df.addShortcut({
      success() {
        $9ToastManager.ToastManager.getInstance().show("添加桌面成功！");
      },
      fail(p0) {
        console.error(p0);
        $9ToastManager.ToastManager.getInstance().show("添加桌面失败，请稍后再试！");
      }
    });
  };
  _ctor.prototype._initGameClubButtonCreate = function () {
    this.gameClubButton = _0x3097df.createGameClubButton({
      type: "text",
      text: " ",
      style: {
        left: this.systemInfo.screenWidth / 2 - 100,
        top: this.systemInfo.screenHeight / 2 - 50,
        width: 200,
        height: 200
      }
    });
    this.gameClubButton.hide();
  };
  _ctor.prototype._onAddToFavorites = function () {
    _0x3097df.onAddToFavorites(function () {
      $9EventManager.EventManager.getInstance().postEvent($9SysEvent.SysEvent.EVENT_SYS_WX_COLLECTION_AWARD);
      return {
        title: "收藏标题",
        imageUrl: ""
      };
    });
  };
  _ctor.prototype._getBannerId = function (p0) {
    undefined === p0 && (p0 = 0);
    return this.platformConfig.adConfig.banner[p0];
  };
  _ctor.prototype.bannerCreate = function (p0, p1) {
    undefined === p0 && (p0 = 0);
    $9WXBanner.WXBanner.getInstance().create(this._getBannerId(p0), p1);
  };
  _ctor.prototype.bannerDestroy = function (p0) {
    undefined === p0 && (p0 = 0);
    $9WXBanner.WXBanner.getInstance().destroy(this._getBannerId(p0));
  };
  _ctor.prototype.bannerHide = function (p0) {
    undefined === p0 && (p0 = 0);
    $9WXBanner.WXBanner.getInstance().hide(this._getBannerId(p0));
  };
  _ctor.prototype.bannerRefreshAD = function (p0, p1) {
    undefined === p0 && (p0 = 0);
    $9WXBanner.WXBanner.getInstance().refreshAD(this._getBannerId(p0), p1);
  };
  _ctor.prototype.bannerShow = function (p0, p1) {
    undefined === p0 && (p0 = 0);
    $9WXBanner.WXBanner.getInstance().show(this._getBannerId(p0), p1);
  };
  _ctor.prototype.bannerTempHide = function () {
    $9WXBanner.WXBanner.getInstance().tempHide();
  };
  _ctor.prototype.bannerTempShow = function () {
    $9WXBanner.WXBanner.getInstance().tempShow();
  };
  _ctor.prototype.checkSession = function (p0) {
    var _caQ = this;
    _0x3097df.checkSession({
      success() {
        console.log("session 未过期");
        if ("" == _caQ.openid) {
          _caQ._wxLogin(p0);
        } else {
          p0(true);
        }
      },
      fail() {
        console.log("session 已过期，需要重新登录");
        _caQ._wxLogin(p0);
      }
    });
  };
  _ctor.prototype._wxLogin = function (p0) {
    var _cjH = this;
    _0x3097df.login({
      success(p1) {
        var _clo = $9GameUser.GameUser.getInstance();
        console.log("登录成功", p1);
        if ("" != _clo.openid && _clo.sendLoginEvent) {
          p0(true);
        } else {
          $9HttpUtils.HttpUtils.doPost($9GameConfig.GameConfig.adminUrlBase + "v1/dygame/wxLogin", null, {
            appkey: _cjH.platformConfig.appKey,
            code: p1.code,
            anonymous_code: p1.anonymousCode
          }, true, function (p2, p3) {
            console.info("checkSession data: ", p3);
            _clo.sendLoginEvent = true;
            if (p2) {
              _cjH.openid = p3.data.openid;
              _clo.openid = p3.data.openid;
              _clo.unionId = p3.data.unionid;
              $9GameDataManager.GameDataManager.recoveryData(true);
            }
            var _cCY = null;
            $9GameData.GameData.shareLevelId && (_cCY = {
              shareId: $9GameData.GameData.shareLevelId
            });
            _cjH.sendEvent($9SysEvent.SysEvent.EVENT_SYS_YK_APP_LOGIN, _cCY);
            p0(true);
          });
        }
      },
      fail(p1) {
        console.log("登录失败", p1);
        p0(false);
      }
    });
  };
  _ctor.prototype.createUserInfoButton = function (p0, p1) {
    var _cNi = this;
    if (this.userInfoButton) {
      this.showUserInfoButton();
    } else {
      p1 = p1 || {
        left: 0,
        top: 0,
        width: 50,
        height: 50
      };
      this.getAuth(_0x3d251b.userInfo, false, false).then(function () {
        _cNi.getUserInfo();
        p0 && p0(1);
      }).catch(function () {
        _cNi.userInfoButton = _0x3097df.createUserInfoButton({
          type: "image",
          style: {
            left: p1.left,
            top: p1.top,
            width: p1.width,
            height: p1.height
          }
        });
        _cNi.userInfoButton.onTap(function (p2) {
          if (p2.errMsg.indexOf(":ok") > -1 && p2.rawData) {
            console.log("授权成功", p2);
            _cNi.getUserInfo();
            _cNi.destroyUserInfoButton();
            p0 && p0(2);
          } else {
            console.log("授权失败", p2);
            p0 && p0(0);
          }
        });
      });
    }
  };
  _ctor.prototype.showUserInfoButton = function () {
    this.userInfoButton && this.userInfoButton.show();
  };
  _ctor.prototype.hideUserInfoButton = function () {
    this.userInfoButton && this.userInfoButton.hide();
  };
  _ctor.prototype.destroyUserInfoButton = function () {
    this.userInfoButton && this.userInfoButton.destroy();
    this.userInfoButton = null;
  };
  _ctor.prototype.getUserInfo = function () {
    var _dsQ = $9GameUser.GameUser.getInstance();
    "" == _dsQ.userName && _0x3097df.getUserInfo({
      success(p0) {
        _dsQ.userName = p0.userInfo.nickName;
        _dsQ.userIcon = p0.userInfo.avatarUrl;
      },
      fail(p0) {
        console.log("getUserInfo 调用失败", p0.errMsg);
      }
    });
  };
  _ctor.prototype.getStorageSync = function (p0) {
    try {
      return _0x3097df.getStorageSync(p0);
    } catch (_0x57bbc4) {
      console.log("getStorageSync调用失败");
      return null;
    }
  };
  _ctor.prototype.init = function () {
    console.log("微信小游戏 init");
    $9GameConfig.GameConfig.adminUrlBase = "https://bi-api.yigomob.com/api/";
    $9WXRecorder.WXRecorder.getInstance().initGameRecorderManager();
    this._initParam();
    this._initNetworkType();
    this._initLaunchOptions();
    this._initEvent();
    this._login();
    this._onShareAppMessage();
    this._onAddToFavorites();
    this._initGameClubButtonCreate();
  };
  _ctor.prototype._initParam = function () {
    this.platformConfig = $9GameConfig.GameConfig.platformConfig[$9PlatformConfig.PlatformType.WXMiniGame];
    this.launchOptions = _0x3097df.getLaunchOptionsSync();
    this.systemInfo = _0x3097df.getSystemInfoSync();
    $9GameData.GameData.safeAreaY = this.systemInfo.safeArea.top;
    var _dUo = this;
    _0x3097df.getSetting && _0x3097df.getSetting({
      withSubscriptions: true,
      success(p0) {
        console.log("-----withSubscriptions", p0);
        var _dYn = ["SYS_MSG_TYPE_RANK"];
        var _dZk = Object.values(_dUo.platformConfig.subscribeMessageTmplIdsConfig);
        for (var _ebi = 0; _ebi < _dYn.length; _ebi++) {
          "accept" != p0.subscriptionsSetting[_dYn[_ebi]] && _dUo.msgSystemArr.push(_dYn[_ebi]);
        }
        for (_ebi = 0; _ebi < _dZk.length; _ebi++) {
          "accept" != p0.subscriptionsSetting[_dZk[_ebi]] && _dUo.msgArr.push(_dZk[_ebi]);
        }
      }
    });
    $9WXRewardVideo.WXRewardVideo.getInstance().create(this.platformConfig.adConfig.video[0], function () {});
    console.log("launchOptions: ", this.launchOptions);
    console.log("systemInfo: ", this.systemInfo);
  };
  _ctor.prototype._initNetworkType = function () {
    var _epg = this;
    return new Promise(function (p0) {
      _0x3097df.getNetworkType({
        success(p1) {
          console.log("networkType =====>>>>> " + p1.networkType);
          _epg.networkType = p1.networkType;
          if ("none" == _epg.networkType) {
            $9ToastManager.ToastManager.getInstance().show("网络异常，请检查网络!");
            p0(false);
          } else {
            p0(true);
          }
        },
        fail(p1) {
          console.log("getNetworkType调用失败", p1);
          p0(false);
        }
      });
    });
  };
  _ctor.prototype._initLaunchOptions = function () {
    var _eDf = this.launchOptions.query;
    var _eEb = this.launchOptions.scene;
    this._adScene.indexOf(_eEb) > -1 && (_eDf.clickid = _eEb);
    if (null != _eDf) {
      if ("" == $9GameUser.GameUser.getInstance().clickId) {
        var _eIs = _eDf.clue_token;
        null != _eIs && "" != _eIs && ($9GameUser.GameUser.getInstance().clickId = _eIs);
      }
      if ("" == $9GameUser.GameUser.getInstance().projectId) {
        var _eMM = _eDf.project_id;
        null != _eMM && "" != _eMM && ($9GameUser.GameUser.getInstance().projectId = _eMM);
      }
      if ("" == $9GameUser.GameUser.getInstance().promotionId) {
        var _eRk = _eDf.promotion_id;
        null != _eRk && "" != _eRk && ($9GameUser.GameUser.getInstance().promotionId = _eRk);
      }
      if ("" == $9GameUser.GameUser.getInstance().callback) {
        var _eVJ = _eDf.callback;
        null != _eVJ && "" != _eVJ && ($9GameUser.GameUser.getInstance().callback = _eVJ);
      }
      if ("" == $9GameUser.GameUser.getInstance().ksCampaignId) {
        var _faf = _eDf.ksCampaignId;
        null != _faf && "" != _faf && ($9GameUser.GameUser.getInstance().ksCampaignId = _faf);
      }
      if ("" == $9GameUser.GameUser.getInstance().ksUnitId) {
        var _feF = _eDf.ksUnitId;
        null != _feF && "" != _feF && ($9GameUser.GameUser.getInstance().ksUnitId = _feF);
      }
    }
    "" == $9GameUser.GameUser.getInstance().sceneId && ($9GameUser.GameUser.getInstance().sceneId = _eEb);
    this.collectionSceneArr.indexOf(_eEb) >= 0 && ($9GameData.GameData.isLaunchFromTTSidebarCard = true);
    _eDf.shareLevelId && ($9GameData.GameData.shareLevelId = _eDf.shareLevelId.toString());
  };
  _ctor.prototype._initEvent = function () {
    var _fpl = this;
    $9EventManager.EventManager.getInstance().regisEvent($9SysEvent.SysEvent.EVENT_SYS_WX_SHOW_GAME_CLUB, function () {
      _fpl.gameClubButton && _fpl.gameClubButton.show();
    }, this);
    $9EventManager.EventManager.getInstance().regisEvent($9SysEvent.SysEvent.EVENT_SYS_WX_HIDE_GAME_CLUB, function () {
      _fpl.gameClubButton && _fpl.gameClubButton.hide();
    }, this);
    _0x3097df.onShow(function (p0) {
      console.log("onShow", p0);
      console.log("onShow", p0.query, $9SysData.SysData.getInstance().sharing, $9SysData.SysData.getInstance().playRewardVideoAd);
      _fpl.collectionSceneArr.indexOf(p0.scene) >= 0 && ($9GameData.GameData.isLaunchFromTTSidebarCard = true);
      console.log(p0.scene, "------------", $9GameData.GameData.isLaunchFromTTSidebarCard);
      $9AudioManager.AudioManager.getInstance().resumeAll();
      var _fHs = new Date().getTime();
      if ($9SysData.SysData.getInstance().sharing) {
        $9SysData.SysData.getInstance().sharing = false;
        $9GameData.GameData.gameStatus = $9GameEmun.GameStatus.GAMING;
        $9EventManager.EventManager.getInstance().postEvent($9SysEvent.SysEvent.EVENT_SYS_GET_TIPS_BY_SHARE, (_fHs - $9SysData.SysData.getInstance().shareTime) / 1e3 > 3);
        console.log("time", _fHs, $9SysData.SysData.getInstance().shareTime);
        if ((_fHs - $9SysData.SysData.getInstance().shareTime) / 1e3 > 3) {
          console.log("success", (_fHs - $9SysData.SysData.getInstance().shareTime) / 1e3), _fpl.shareSuccessCall && _fpl.shareSuccessCall(), $9SysData.SysData.getInstance().isAdConvertShare && ($9GameData.GameData.adConvertShareFailNum = 0);
        } else if ($9SysData.SysData.getInstance().isAdConvertShare) {
          console.log("fail", $9GameData.GameData.adConvertShareFailNum), $9GameData.GameData.adConvertShareFailNum++, $9GameData.GameData.adConvertShareFailNum >= 2 ? ($9GameData.GameData.adConvertShareFailNum = 0, _fpl.shareFailCall && _fpl.shareFailCall()) : $9EventManager.EventManager.getInstance().postEvent($9SysEvent.SysEvent.EVENT_SYS_WECHAT_SHARE_END, {
            shareFuncName: _fpl.shareFuncSource,
            success: _fpl.shareSuccessCall,
            fail: _fpl.shareFailCall,
            isAdConvertShare: true
          });
        } else {
          $9EventManager.EventManager.getInstance().postEvent($9SysEvent.SysEvent.EVENT_SYS_WECHAT_SHARE_END, {
            shareFuncName: _fpl.shareFuncSource
          });
        }
        $9SysData.SysData.getInstance().isAdConvertShare = false;
        _fpl.shareSuccessCall = null;
        _fpl.shareFailCall = null;
      }
      $9SysData.SysData.getInstance().playRewardVideoAd || (_fpl.startTime = new Date().getTime());
      $9SysData.SysData.getInstance().playRewardVideoAd = false;
    });
    _0x3097df.onHide(function (p0) {
      console.log("onHide", p0.query, $9SysData.SysData.getInstance().playRewardVideoAd);
      $9AudioManager.AudioManager.getInstance().pauseAll();
      if (!$9SysData.SysData.getInstance().playRewardVideoAd) {
        _fpl.startTime > 0 && _fpl.sendEvent($9SysEvent.SysEvent.EVENT_SYS_YK_APP_DURATION, null, Math.floor((new Date().getTime() - _fpl.startTime) / 1e3));
        _fpl._setCloudStorageSync(["completeLevel", "unlockLevel", "unlockLevelAll", "prompt", "unlockKey"]);
      }
    });
  };
  _ctor.prototype._getInitCloudStorage = function () {
    console.info("wx getCloudStorage =====>>>>>");
    $9GameConfig.GameConfig.canCreateCloud && null != this.cloud && this.cloud.get({
      success(p0) {
        console.info("success: ", p0.data);
        $9GameUser.GameUser.getInstance().cloudStorage = true;
        var _gMu = p0.data;
        if (_gMu) {
          $9GameUser.GameUser.getInstance().uuid = _gMu.uuid;
          $9GameUser.GameUser.getInstance().installTime = _gMu.installTime;
          $9GameUser.GameUser.getInstance().openid = _gMu.openid;
          $9GameUser.GameUser.getInstance().unionId = _gMu.unionId;
          $9GameUser.GameUser.getInstance().clickId = _gMu.clickId;
          $9GameUser.GameUser.getInstance().projectId = _gMu.projectId;
          $9GameUser.GameUser.getInstance().promotionId = _gMu.promotionId;
          $9GameUser.GameUser.getInstance().sceneId = _gMu.sceneId;
        }
      },
      fail(p0) {
        console.info("fail: ", p0.data);
        $9GameUser.GameUser.getInstance().cloudStorage = true;
      }
    });
  };
  _ctor.prototype._getCloudStorageData = function () {
    return {
      data: {
        uuid: $9GameUser.GameUser.getInstance().uuid,
        installTime: $9GameUser.GameUser.getInstance().installTime,
        openid: $9GameUser.GameUser.getInstance().openid,
        unionId: $9GameUser.GameUser.getInstance().unionId,
        clickId: $9GameUser.GameUser.getInstance().clickId,
        projectId: $9GameUser.GameUser.getInstance().projectId,
        promotionId: $9GameUser.GameUser.getInstance().promotionId,
        sceneId: $9GameUser.GameUser.getInstance().sceneId
      }
    };
  };
  _ctor.prototype._login = function () {
    var _hpJ = this;
    this.checkSession(function () {
      _hpJ.sendEvent($9SysEvent.SysEvent.EVENT_SYS_YK_APP_OPEN);
      $9GameDataManager.GameDataManager.loadServerUserDataVersion();
      _hpJ._initCloudDatabase();
    });
  };
  _ctor.prototype._initCloudDatabase = function () {
    if (this.platformConfig.cloudEnvID) {
      console.info("_initCloudDatabase >>>>>>>>>>>>>>>>>");
      _0x3097df.cloud.init({
        env: this.platformConfig.cloudEnvID
      });
      var _hzC = _0x3097df.cloud.database();
      this.collection = _hzC.collection("GameUser");
      this.cloud = "" == this.openid ? null : this.collection.doc(this.openid);
      console.info(this.openid, this.collection.doc(this.openid));
      this._getInitCloudStorage();
    }
  };
  _ctor.prototype._getShareData = function () {
    var _hGF = {
      imageUrlId: "",
      title: "",
      desc: "",
      query: "",
      imageUrl: ""
    };
    var _hJj = $9GameData.GameData.shareConfig.length > 0 ? $9GameData.GameData.shareConfig[$9RandomUtils.RandomUtils.randInt(0, $9GameData.GameData.shareConfig.length - 1)] : this.platformConfig.shareConfig[0];
    if (_hJj) {
      _hGF.imageUrlId = _hJj.templateId;
      _hGF.title = _hJj.title;
      _hGF.desc = _hJj.desc;
      _hGF.query = _hJj.query;
      _hGF.imageUrl = _hJj.imageUrl;
    }
    return _hGF;
  };
  _ctor.prototype._onShareAppMessage = function () {
    var _hTZ = this;
    _0x3097df.onShareAppMessage(function () {
      return _hTZ._getShareData();
    });
    _0x3097df.onShareTimeline(function () {
      return _hTZ._getShareData();
    });
    _0x3097df.onAddToFavorites(function () {
      return _hTZ._getShareData();
    });
    _0x3097df.showShareMenu({
      withShareTicket: true,
      menus: ["shareAppMessage", "shareTimeline"]
    });
  };
  _ctor.prototype.interstitialShow = function (p0, p1) {
    $9WXInterstitial.WXInterstitial.getInstance().show(this.platformConfig.adConfig.interstitial[p0], p1);
  };
  _ctor.prototype.onFavoriteStateChange = function (p0) {
    _0x3097df.onFavoriteStateChange && _0x3097df.onFavoriteStateChange(p0);
  };
  _ctor.prototype.recorderPause = function () {
    $9WXRecorder.WXRecorder.getInstance().pause();
  };
  _ctor.prototype.recorderResume = function () {
    $9WXRecorder.WXRecorder.getInstance().resume();
  };
  _ctor.prototype.recorderStart = function () {
    $9WXRecorder.WXRecorder.getInstance().start();
  };
  _ctor.prototype.recorderStop = function () {
    $9WXRecorder.WXRecorder.getInstance().stop();
  };
  _ctor.prototype.createVideo = function (p0) {
    undefined === p0 && (p0 = 0);
    $9WXRewardVideo.WXRewardVideo.getInstance().create(this.platformConfig.adConfig.video[p0], null);
  };
  _ctor.prototype.rewardVideoAdShow = function (p0, p1) {
    var _iyd = this;
    undefined === p1 && (p1 = 0);
    if ($9GameConfig.GameConfig.isShowADWx) {
      this._initNetworkType().then(function (p2) {
        p2 && $9WXRewardVideo.WXRewardVideo.getInstance().playVideo(_iyd.platformConfig.adConfig.video[p1], p0);
      });
    } else {
      p0(true);
    }
  };
  _ctor.prototype.sendEvent = function (p0, p1, p2) {
    p1 && p1.time && (p2 = p1.time);
    console.info("sendEvent >>>>>>>>>> ", p0, p1);
    var _iJD = {
      appkey: this.platformConfig.appKey,
      uuid: $9GameUser.GameUser.getInstance().uuid,
      app_channel: "weixin",
      app_init_channel: "weixin",
      host_app_name: this.systemInfo.appName,
      sdk_version: this.systemInfo.SDKVersion,
      os_version: this.systemInfo.system,
      brand: this.systemInfo.brand,
      device_model: this.systemInfo.model,
      network_type: this.networkType,
      os_type: this.systemInfo.platform,
      event_time: $9TimeUtils.TimeUtils.formatDate(new Date()),
      install_time: $9GameUser.GameUser.getInstance().installTime,
      event_id: p0,
      event_param: p1,
      duration: p2,
      openid: $9GameUser.GameUser.getInstance().openid,
      unionid: $9GameUser.GameUser.getInstance().unionId,
      clickid: $9GameUser.GameUser.getInstance().clickId,
      projectid: $9GameUser.GameUser.getInstance().projectId,
      promotionid: $9GameUser.GameUser.getInstance().promotionId,
      scene_id: $9GameUser.GameUser.getInstance().sceneId,
      scene_id_2: this.launchOptions.scene,
      callback: $9GameUser.GameUser.getInstance().callback,
      ksCampaignId: $9GameUser.GameUser.getInstance().ksCampaignId,
      ksUnitId: $9GameUser.GameUser.getInstance().ksUnitId
    };
    $9HttpUtils.HttpUtils.doPost($9GameConfig.GameConfig.adminUrlBase + "v1/dygame/event", null, _iJD, true, function () {});
  };
  _ctor.prototype.setStorageSync = function (p0, p1) {
    try {
      _0x3097df.setStorageSync(p0, p1);
    } catch (_0x23d177) {
      console.log("setStorageSync调用失败");
    }
  };
  _ctor.prototype.shareAppMessage = function (p0) {
    var _jrr = {};
    p0 && p0.templateId && (_jrr.imageUrlId = p0.templateId);
    p0 && p0.query && (_jrr.query = p0.query);
    p0 && p0.title && (_jrr.title = p0.title);
    p0 && p0.imageUrl && (_jrr.imageUrl = p0.imageUrl);
    this.shareFuncSource = "shareAppMessage";
    $9SysData.SysData.getInstance().sharing = true;
    $9SysData.SysData.getInstance().shareTime = new Date().getTime();
    this.shareSuccessCall = p0 ? p0.success : null;
    this.shareFailCall = p0 ? p0.fail : null;
    _0x3097df.shareAppMessage && _0x3097df.shareAppMessage(_jrr);
  };
  _ctor.prototype.shareAppMessageByVideo = function (p0) {
    this.shareFuncSource = "shareAppMessageByVideo";
    $9SysData.SysData.getInstance().sharing = true;
    $9SysData.SysData.getInstance().shareTime = new Date().getTime();
    this.shareSuccessCall = p0 ? p0.success : null;
    this.shareFailCall = p0 ? p0.fail : null;
    $9WXRecorder.WXRecorder.getInstance().shareAppMessage();
  };
  _ctor.prototype.showFavoriteGuide = function (p0) {
    _0x3097df.showFavoriteGuide && _0x3097df.showFavoriteGuide(p0);
  };
  _ctor.prototype.updateVersion = function () {
    if (_0x3097df && _0x3097df.getUpdateManager) {
      var _jTf = _0x3097df.getUpdateManager();
      _jTf.onCheckForUpdate(function (p0) {
        if (p0.hasUpdate) {
          _jTf.onUpdateReady(function () {
            _0x3097df.showModal({
              title: "更新提示",
              content: "新版本已经准备好，是否重启应用？",
              success(p1) {
                p1.confirm && _jTf.applyUpdate();
              }
            });
          });
          _jTf.onUpdateFailed(function () {
            _0x3097df.showModal({
              title: "发现新版本",
              content: "请删除当前小程序，重新搜索打开..."
            });
          });
        }
      });
    }
  };
  _ctor.prototype.getCloudStorageSync = function () {
    cc.log("wx getCloudStorageSync======>>>>>>>>>>>>>>>>>>");
  };
  _ctor.prototype.setCloudStorageSync = function () {
    console.info("wx setCloudStorageSync ======>>>>>>>>>>>>>>>>>>");
  };
  _ctor.prototype._setCloudStorageSync = function () {};
  _ctor.prototype.requestSubscribeMessages = function (p0) {
    undefined === p0 && (p0 = []);
    if (this.msgArr.length > 0 && !$9GameUser.GameUser.getInstance().isGameUpdateTriggered) {
      console.log("WX requestSubscribeMessages  msgArr======>>>>>>>>>>>>>>>>>>", this.msgArr);
      var _kte = this;
      _0x3097df.requestSubscribeMessage && _0x3097df.requestSubscribeMessage({
        tmplIds: _kte.msgArr,
        success(p1) {
          $9GameUser.GameUser.getInstance().isGameUpdateTriggered = true;
          console.log("wx requestSubscribeMessages success", p1);
          var _kzz = [];
          var _kAf = [];
          _kte.msgArr.forEach(function (p2) {
            if ("accept" == p1[p2]) {
              _kzz.push(p2);
            } else {
              "reject" == p1[p2] && _kAf.push(p2);
            }
          });
          _kzz.length > 0 && $9PlatformManager.PlatformManager.getInstance().sendEvent("reqSubMsg", {
            tmplIds: _kzz,
            result: "success"
          });
          _kAf.length > 0 && $9PlatformManager.PlatformManager.getInstance().sendEvent("reqSubMsg", {
            tmplIds: _kAf,
            result: "fail"
          });
        },
        fail(p1) {
          console.log("wx requestSubscribeMessages fail", p1);
          $9PlatformManager.PlatformManager.getInstance().sendEvent("reqSubMsg", {
            tmplIds: _kte.msgArr,
            result: "fail"
          });
        }
      });
    } else if (this.msgSystemArr.length > 0 && !$9GameUser.GameUser.getInstance().isFeedTriggered) {
      console.log("WX requestSystemSubscribe  msgSystemArr======>>>>>>>>>>>>>>>>>>", this.msgSystemArr);
      _0x3097df.requestSubscribeSystemMessage && _0x3097df.requestSubscribeSystemMessage({
        msgTypeList: this.msgSystemArr,
        success(p1) {
          $9GameUser.GameUser.getInstance().isFeedTriggered = false;
          console.log("wx requestSubscribeSystemMessage success", p1);
        },
        fail(p1) {
          console.log("wx requestSubscribeSystemMessage fail", p1);
        }
      });
    }
  };
  _ctor.prototype.vibrateShort = function () {
    _0x3097df.vibrateShort({
      type: "heavy"
    });
  };
  _ctor.prototype.vibrateLong = function () {
    _0x3097df.vibrateLong();
  };
  _ctor.prototype.triggerGC = function () {
    _0x3097df.triggerGC();
  };
  _ctor.prototype.setUserCloudStorage = function (p0) {
    _0x3097df.setUserCloudStorage({
      KVDataList: [{
        key: "newscore",
        value: p0.toString()
      }],
      success(p1) {
        console.log("wx.setUserCloudStorage调用成功:", p1);
      },
      fail(p1) {
        console.log("wx.setUserCloudStorage调用失败:", p1);
      }
    });
  };
  _ctor.prototype.needAuthorization = function () {
    return new Promise(function (p0, p1) {
      _0x3097df.getPrivacySetting || p1("");
      _0x3097df.getPrivacySetting({
        success(p2) {
          console.log("getPrivacySetting success:", p2);
          if (p2.needAuthorization) {
            p0("");
          } else {
            p1();
          }
        },
        fail(p2) {
          console.log("getPrivacySetting fail:", p2);
          p1();
        }
      });
    });
  };
  _ctor.prototype.requirePrivacyAuthorize = function () {
    return new Promise(function (p0, p1) {
      if (!_0x3097df.requirePrivacyAuthorize) {
        console.log("版本太低");
        return void p1();
      }
      _0x3097df.requirePrivacyAuthorize({
        success() {
          console.log("requirePrivacyAuthorize success");
          p0("");
        },
        fail(p2) {
          console.log("requirePrivacyAuthorize fail:", p2);
          p1();
        }
      });
    });
  };
  _ctor.prototype.authorize = function (p0, p1, p2, p3, p4) {
    if ("userInfo" === p0) {
      console.warn("除了用户信息以外，其他的授权可以通过authorize获取");
      return void p4();
    }
    _0x3097df.authorize({
      scope: "scope." + p0
    }).then(function (p5) {
      console.log("用户已授权", p5);
      p3("");
    }).catch(function (p5) {
      console.log("用户未授权", p5);
      p4();
    });
  };
  _ctor.prototype.getAuth = function (p0, p1, p2) {
    var _mcA = this;
    undefined === p1 && (p1 = true);
    undefined === p2 && (p2 = true);
    if (this.cachedPromiseScope[p0]) {
      return this.cachedPromiseScope[p0];
    } else {
      return this.cachedPromiseScope[p0] = new Promise(function (p3, p4) {
        _0x3097df.getSetting({
          success(p5) {
            var _mkE = "scope." + p0;
            var _mlE = p5.authSetting[_mkE];
            if (true === _mlE) {
              console.log("已授权");
              return void p3("");
            }
            _mcA.needAuthorization().then(function () {
              console.log("需要隐私弹窗");
              if (p2) {
                _mcA.requirePrivacyAuthorize().then(function () {
                  console.log("用户同意弹窗");
                  _mcA.authorize(p0, _mlE, p1, p3, p4);
                }).catch(function () {
                  console.log("用户不同意弹窗");
                  p4();
                });
              } else {
                p4();
              }
            }).catch(function () {
              console.log("不需要隐私弹窗");
              _mcA.authorize(p0, _mlE, p1, p3, p4);
            });
          },
          fail(p5) {
            console.warn("getSetting fail:", p5);
            p4();
          }
        });
      }).then(function () {
        _mcA.scope[p0] = true;
        _mcA.cachedPromiseScope[p0] = null;
        return Promise.resolve("");
      }).catch(function () {
        _mcA.scope[p0] = false;
        _mcA.cachedPromiseScope[p0] = null;
        return Promise.reject();
      }), this.cachedPromiseScope[p0];
    }
  };
  _ctor.prototype.requestFriendInfo = function (p0) {
    this.getAuth(_0x3d251b.WxFriendInteraction).then(function () {
      p0 && p0(true);
    }).catch(function () {
      p0 && p0(false);
    });
  };
  return _ctor;
}();
exports.WX = exp_WX;