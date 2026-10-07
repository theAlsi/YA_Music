#import "AppDelegate.h"

#import <React/RCTBundleURLProvider.h>
#import <ReactAppDependencyProvider/RCTAppDependencyProvider.h>

@implementation AppDelegate

- (void)applicationDidFinishLaunching:(NSNotification *)notification
{
  self.moduleName = @"YAMusic";
  self.initialProps = @{};
  self.dependencyProvider = [RCTAppDependencyProvider new];

  // Сначала даём React Native создать окно и всё остальное
  [super applicationDidFinishLaunching:notification];

  // Теперь окно должно существовать
  NSWindow *window = [[NSApplication sharedApplication] mainWindow];
    
  if (window) {
    // 1. Скрываем текст заголовка
    window.titleVisibility = NSWindowTitleHidden;
      
    // 2. Делаем заголовок прозрачным, чтобы он сливался с контентом
    window.titlebarAppearsTransparent = YES;
      
    // 3. Разрешаем контенту занимать всю область, включая заголовок
    window.styleMask |= NSWindowStyleMaskFullSizeContentView;
      
    // 4. Если нужен сплошной цвет заголовка, а не прозрачность:
    // window.titlebarAppearsTransparent = NO;
    // window.backgroundColor = [NSColor redColor];
  } else {
    // На всякий случай, если окно ещё не стало главным — попробуем чуть позже
    dispatch_async(dispatch_get_main_queue(), ^{
      NSWindow *window = [[NSApplication sharedApplication] mainWindow];
      if (window) {
        window.titleVisibility = NSWindowTitleHidden;
        window.titlebarAppearsTransparent = YES;
        window.styleMask |= NSWindowStyleMaskFullSizeContentView;
      }
    });
  }
}

- (NSURL *)sourceURLForBridge:(RCTBridge *)bridge
{
  return [self bundleURL];
}

- (NSURL *)bundleURL
{
#if DEBUG
  return [[RCTBundleURLProvider sharedSettings] jsBundleURLForBundleRoot:@"index"];
#else
  return [[NSBundle mainBundle] URLForResource:@"main" withExtension:@"jsbundle"];
#endif
}

/// This method controls whether the `concurrentRoot`feature of React18 is turned on or off.
///
/// @see: https://reactjs.org/blog/2022/03/29/react-v18.html
/// @note: This requires to be rendering on Fabric (i.e. on the New Architecture).
/// @return: `true` if the `concurrentRoot` feature is enabled. Otherwise, it returns `false`.
- (BOOL)concurrentRootEnabled
{
#ifdef RN_FABRIC_ENABLED
  return true;
#else
  return false;
#endif
}

@end
