@objc(VLCVideoViewManager)
class VLCVideoViewManager: RCTViewManager {

    override func view() -> NSView! {
        return VLCVideoView()
    }

    override static func requiresMainQueueSetup() -> Bool {
        return true
    }
}
