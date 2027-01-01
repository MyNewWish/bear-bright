import UIKit

@UIApplicationMain
class AppDelegate: UIResponder, UIApplicationDelegate {
}

/// Apps built with the iOS 27 SDK must use the scene lifecycle to launch.
/// Main.storyboard (set in Info.plist) supplies the Capacitor view controller.
class SceneDelegate: UIResponder, UIWindowSceneDelegate {
    var window: UIWindow?
}
