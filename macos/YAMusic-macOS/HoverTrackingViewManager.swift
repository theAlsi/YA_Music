@objc(HoverTrackingViewManager)
class HoverTrackingViewManager: RCTViewManager {
    override func view() -> NSView! {
        return HoverTrackingView()
    }
    
    override static func requiresMainQueueSetup() -> Bool {
        return true
    }
}
