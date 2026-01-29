(function(){
    ClonerLog || (ClonerLog = console.log);
    window.CrazyGames= {
        CrazySDK: {
            getInstance: function() {
                ClonerLog("CrazyGames.CrazySDK.getInstance");

                this.requestAd=  async function(type = "midgame") {
                    setTimeout(() => {
                        this.callListeners && this.callListeners("adFinished", { adType: type });
                    }, 100);
                    ClonerLog("CrazyGames.CrazySDK.getInstance.requestAd");
                    return Promise.resolve();
                };

                this.requestBanner = async function() {
                    ClonerLog("CrazyGames.CrazySDK.getInstance.requestBanner");
                    return Promise.resolve();
                };

                this.postMessage = function(type, data) {
                    ClonerLog("CrazyGames.CrazySDK.getInstance.postMessage", type, data);
                    this.callListeners?.("adFinished", { adType: data?.adType });
                    return;
                }
            }
        },
        SDK: {
            game: {
                gameplayStart: function() {
                    ClonerLog("CrazyGames.SDK.game.gameplayStart", arguments);
                },

                gameplayStop: function() {
                    ClonerLog("CrazyGames.SDK.game.gameplayStop", arguments);
                },

                sdkGameLoadingStart: function() {
                    ClonerLog("CrazyGames.SDK.game.sdkGameLoadingStart", arguments);
                },

                sdkGameLoadingStop: function() {
                    ClonerLog("CrazyGames.SDK.game.sdkGameLoadingStop", arguments);
                },

                happytime: function() {
                    ClonerLog("CrazyGames.SDK.game.happytime", arguments);
                }
            },
            ad: {
                requestAd: function(type, callbacks) {
                    ClonerLog("CrazyGames.SDK.ad.requestAd", type, callbacks);
                    const adFinished= callbacks?.["adFinished"];
                    // const adError= callbacks?.["adError"];
                    const adStarted= callbacks?.["adStarted"];
                    adStarted && adStarted();
                    ClonerAd(adFinished);
                    // adFinished && adFinished();
                }
            },
            banner: {
                requestBanner: function() {
                    ClonerLog("CrazyGames.SDK.banner.requestBanner", arguments);
                }
            }
        }
    }
})();
