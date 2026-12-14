#import <React/RCTBridgeModule.h>

@interface RCT_EXTERN_MODULE(TrackDownloaderModule, NSObject)

RCT_EXTERN_METHOD(downloadTracks:(NSArray *)tracks
                  resolver:(RCTPromiseResolveBlock)resolve
                  rejecter:(RCTPromiseRejectBlock)reject)

@end
