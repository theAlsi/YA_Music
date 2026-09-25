#import <React/RCTBridgeModule.h>

@interface RCT_EXTERN_MODULE(VLCPlayerModule, NSObject)
RCT_EXTERN_METHOD(initialize)
RCT_EXTERN_METHOD(play:(NSString *)urlString)
RCT_EXTERN_METHOD(pause)
RCT_EXTERN_METHOD(setEqualizerPreset:(NSString *)presetName)
RCT_EXTERN_METHOD(setEqualizerBand:(NSInteger *)bandIndex gain:(float *)gain)
RCT_EXTERN_METHOD(disableEqualizer)
RCT_EXTERN_METHOD(getEqualizerPresets)
RCT_EXTERN_METHOD(getPresetBands:(NSString *)presetName)
@end
