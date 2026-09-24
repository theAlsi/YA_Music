// AudioPlayerModule.swift
import Foundation
import AVFoundation

// @objc — обязательно, чтобы React Native нашёл этот класс
@objc(AudioPlayerModule)
class AudioPlayerModule: NSObject {

  private var player: AVPlayer?

  // Метод "играть" — принимает ссылку на поток
  @objc
  func play(_ urlString: String) {
    DispatchQueue.main.async {
      guard let url = URL(string: urlString) else {
        print("Неверный URL: \(urlString)")
        return
      }

      if self.player == nil {
        self.player = AVPlayer(url: url)
      } else {
        self.player?.replaceCurrentItem(with: AVPlayerItem(url: url))
      }

      self.player?.play()
      print("Играет: \(urlString)")
    }
  }

  // Метод "пауза"
  @objc
  func pause() {
    DispatchQueue.main.async {
      self.player?.pause()
      print("Пауза")
    }
  }

  @objc
  static func requiresMainQueueSetup() -> Bool {
    return false
  }
}
