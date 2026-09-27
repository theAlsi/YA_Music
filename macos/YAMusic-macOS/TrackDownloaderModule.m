#import <React/RCTBridgeModule.h>

@interface RCT_EXTERN_MODULE(TrackDownloaderModule, NSObject)

RCT_EXTERN_METHOD(downloadTrack:(NSString *)urlString
                  suggestedName:(NSString *)suggestedName
                  resolver:(RCTPromiseResolveBlock)resolve
                  rejecter:(RCTPromiseRejectBlock)reject)

@end
