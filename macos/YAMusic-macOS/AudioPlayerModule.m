// AudioPlayerModule.m
#import <React/RCTBridgeModule.h>

@interface RCT_EXTERN_MODULE(AudioPlayerModule, NSObject)

RCT_EXTERN_METHOD(play:(NSString *)urlString)
RCT_EXTERN_METHOD(pause)

@end
