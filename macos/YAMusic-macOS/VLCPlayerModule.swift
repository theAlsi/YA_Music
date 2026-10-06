import Foundation
import VLCKit // Импортируем VLCKit

@objc(VLCPlayerModule)
class VLCPlayerModule: RCTEventEmitter {
  
  private var player: VLCMediaPlayer?
  private var hasListeners = false
  private var lastTimeEventSent: TimeInterval = 0
  private var didEmitEndForCurrentTrack = false
  private var didEmitStartForCurrentTrack = false

  override init() {
    super.init()
    // Подписываемся на нотификации от всех VLCMediaPlayer
    NotificationCenter.default.addObserver(
      self,
      selector: #selector(handleLoudnessChanged(_:)),
      name: NSNotification.Name(VLCMediaPlayerLoudnessChanged),
      object: nil
    )
  }

  deinit {
    NotificationCenter.default.removeObserver(self)
  }

  override func supportedEvents() -> [String]! {
    return [
      "onLoudnessUpdate",
      "onPlayerStateChanged",
      "onPlayerTimeChanged",
      "onPlayerEndReached",
      "onPlayerStart",
      "onPlayerError"
    ]
  }

  override func startObserving() { hasListeners = true }
  override func stopObserving() { hasListeners = false }
  

  @objc
  private func handleLoudnessChanged(_ notification: Notification) {    
    guard hasListeners,
      let player = notification.object as? VLCMediaPlayer,
      let loudness = player.momentaryLoudness else { return }

    let value = loudness.loudnessValue          // double, обычно −40…0
    let date = loudness.date                    // int64, mach_absolute_time

    // Нормализуем в 0…1 для удобства UI (диапазон −40…0 LUFS)
    let normalized = max(0.0, min(1.0, (value + 40.0) / 40.0))
    
    sendEvent(withName: "onLoudnessUpdate", body: [
      "loudness": value,       // сырое значение в LUFS
      "normalized": normalized, // 0…1 для индикатора
      "date": date
    ])
  }

  @objc
  func initialize() {
    DispatchQueue.main.async {
      guard self.player == nil else {
        print("VLC плеер уже инициализирован")
        return
      }
      
      let player = VLCMediaPlayer()
      player.delegate = self
      self.player = player
      
      print("VLC плеер инициализирован")
    }
  }

  @objc
  func play(_ urlString: String) {
    DispatchQueue.main.async {
      guard let player = self.player else {
        print("Ошибка: VLC плеер не инициализирован, вызовите initialize()")
        return
      }
      guard let url = URL(string: urlString) else {
        print("Неверный URL: \(urlString)")
        return
      }
      
      let media = VLCMedia(url: url)
      
      self.didEmitEndForCurrentTrack = false
      self.didEmitStartForCurrentTrack = false
      
      // Устанавливаем новое медиа и запускаем
      player.media = media
      player.play()
      print("VLC играет: \(urlString)")
    }
  }

  @objc
  func pause() {
    DispatchQueue.main.async {
      self.didEmitEndForCurrentTrack = true
      
      self.player?.pause()
    }
  }
  
  @objc
  func stop() {
    DispatchQueue.main.async {
      self.player?.stop()
    }
  }
  
  @objc
  func resume() {
      DispatchQueue.main.async {
        self.didEmitEndForCurrentTrack = false
          
        self.player?.play()
      }
  }

  @objc
  override static func requiresMainQueueSetup() -> Bool {
    return false
  }
  
  @objc
  func setEqualizerPreset(_ presetName: String) {
      DispatchQueue.main.async {
          guard let player = self.player else { return }
          
          // Ищем нужный пресет по имени
          let preset = VLCAudioEqualizer.presets.first { $0.name == presetName }
          
          if let preset = preset {
              // Создаём эквалайзер на основе пресета и применяем
              let equalizer = VLCAudioEqualizer(preset: preset)
            player.equalizer = equalizer
              print("Эквалайзер установлен: \(presetName)")
          } else {
              // Если имя не найдено, создаём чистый эквалайзер
              let equalizer = VLCAudioEqualizer()
              player.equalizer = equalizer
          }
      }
  }
  
  @objc
  func setEqualizerBand(_ bandIndex: Int, gain: Float) {
      DispatchQueue.main.async {
        guard let player = self.player else { return }
                        
        let equalizer = player.equalizer ?? VLCAudioEqualizer()
                  
        if bandIndex >= 0 && bandIndex < equalizer.bands.count {
            equalizer.bands[bandIndex].amplification = gain
            // После изменения полос нужно снова присвоить эквалайзер,
            // чтобы VLC применил изменения
            player.equalizer = equalizer
        }
      }
  }
  
  @objc
  func disableEqualizer() {
      DispatchQueue.main.async {
          // Передача nil отключает эквалайзер
        self.player?.equalizer = nil
          print("Эквалайзер отключен")
      }
  }
  
  @objc
  func getEqualizerPresets() -> [String] {
      // VLCAudioEqualizer.presets — это массив объектов VLCAudioEqualizerPreset
      // Каждый объект имеет свойство name (String)
      let presets = VLCAudioEqualizer.presets
      return presets.map { $0.name }
  }
  
  @objc
  func getPresetBands(_ presetName: String) -> [[String: Any]] {
      // Находим пресет по имени
      guard let preset = VLCAudioEqualizer.presets.first(where: { $0.name == presetName }) else {
          return []
      }
      
      // Создаём эквалайзер на основе этого пресета
      let equalizer = VLCAudioEqualizer(preset: preset)
      
      // Проходим по всем полосам и собираем их частоты и усиления
      var bandsInfo: [[String: Any]] = []
      for band in equalizer.bands {
          bandsInfo.append([
              "frequency": band.frequency,
              "amplification": band.amplification
          ])
      }
      
      return bandsInfo
  }
  
  @objc
  func setVolume(_ volume: NSNumber,
                 resolver resolve: @escaping RCTPromiseResolveBlock,
                 rejecter reject: @escaping RCTPromiseRejectBlock) {
      DispatchQueue.main.async {
        guard let player = self.player else {
          reject("NO_PLAYER", "Плеер не инициализирован", nil)
          return
        }
        
        let vol = max(0, min(200, volume.int32Value))
        player.audio?.volume = vol
        resolve(Int(player.audio?.volume ?? 0))
      }
  }
  
  @objc
  func getVolume(_ resolve: @escaping RCTPromiseResolveBlock,
                 rejecter reject: @escaping RCTPromiseRejectBlock) {
    guard let player = self.player else {
      resolve(["volume": 0, "mute": true])
      return
    }
    
    resolve([
      "volume": Int(player.audio?.volume ?? 0),
      "mute": player.audio?.isMuted ?? false
    ])
  }
  
  @objc
  func setMute(_ mute: Bool,
               resolver resolve: @escaping RCTPromiseResolveBlock,
               rejecter reject: @escaping RCTPromiseRejectBlock) {
      DispatchQueue.main.async {
          guard let player = self.player else {
              reject("NO_PLAYER", "Плеер не инициализирован", nil)
              return
          }
        
        player.audio?.isMuted = mute
        
        resolve(player.audio?.isMuted)
      }
  }

  /// Проверить, включён ли mute.
  @objc
  func isMuted(_ resolve: @escaping RCTPromiseResolveBlock,
               rejecter reject: @escaping RCTPromiseRejectBlock) {
    resolve(self.player?.audio?.isMuted ?? false)
  }
  
  // Получить текущую позицию в миллисекундах
  @objc
  func getPosition(_ resolve: @escaping RCTPromiseResolveBlock,
                   rejecter reject: @escaping RCTPromiseRejectBlock) {
      guard let player = self.player else {
          resolve(0)
          return
      }
      resolve(Int(player.time.intValue)) // позиция в мс
  }

  // Получить длительность трека в миллисекундах
  @objc
  func getDuration(_ resolve: @escaping RCTPromiseResolveBlock,
                   rejecter reject: @escaping RCTPromiseRejectBlock) {
      guard let player = self.player else {
          resolve(0)
          return
      }
      resolve(Int(player.media?.length.intValue ?? 0))
  }

  // Перемотать на указанную позицию (в миллисекундах)
  @objc
  func seek(_ positionMs: NSNumber,
            resolver resolve: @escaping RCTPromiseResolveBlock,
            rejecter reject: @escaping RCTPromiseRejectBlock) {
    
      DispatchQueue.main.async {
          guard let player = self.player else {
              reject("NO_PLAYER", "Плеер не инициализирован", nil)
              return
          }
          
          let time = VLCTime(int: Int32(positionMs.intValue))
          player.time = time
          resolve(nil)
      }
  }
  
  // Получение статуса VLC
  @objc
  func getState(_ resolve: @escaping RCTPromiseResolveBlock,
                rejecter reject: @escaping RCTPromiseRejectBlock) {
    guard let player = self.player else {
      resolve("stopped")
      return
    }
    
    resolve(stateToString(player.state))
  }
  private func stateToString(_ state: VLCMediaPlayerState) -> String {
      switch state {
      case .stopped:    return "stopped"
      case .opening:    return "opening"
      case .buffering:  return "buffering"
      case .playing:    return "playing"
      case .paused:     return "paused"
      case .ended:      return "ended"
      case .error:      return "error"
      @unknown default: return "unknown"
    }
  }
}

// MARK: - VLCMediaPlayerDelegate

extension VLCPlayerModule: VLCMediaPlayerDelegate {

  /// Вызывается при любом изменении состояния плеера
  func mediaPlayerStateChanged(_ aNotification: Notification) {
    guard hasListeners, let player = self.player else { return }
    
    let duration = Int(player.media?.length.intValue ?? 0)
    
    let stateStr = stateToString(player.state)
        
    sendEvent(withName: "onPlayerStateChanged", body: [
      "state": stateStr,
      "isPlaying": player.isPlaying,
      "position": player.position,                  // 0.0 ... 1.0
      "time": Int(player.time.intValue),            // мс
      "duration": duration
    ])
    
    if !didEmitEndForCurrentTrack && !player.isPlaying && player.position >= 0.90 {
      sendEvent(withName: "onPlayerEndReached", body: [:])
    }
    
    if player.state == .playing {
      if !didEmitStartForCurrentTrack {
        didEmitStartForCurrentTrack = true
        sendEvent(withName: "onPlayerStart", body: [:])
      }
    }
    
    if player.state == .paused {
      // Если плеер на паузе/остановлен — отдаём минимум
      sendEvent(withName: "onLoudnessUpdate", body: [
        "loudness": -40.0,   // минимум в LUFS
        "normalized": 0.0,   // минимум для индикатора
        "date": 0
      ])
    }
  }

  /// Вызывается регулярно во время воспроизведения — можно использовать для прогресс-бара
  func mediaPlayerTimeChanged(_ aNotification: Notification) {
    guard hasListeners, let player = self.player else { return }
    
    let now = Date().timeIntervalSince1970
    if now - lastTimeEventSent < 0.25 { return } // не чаще 4 раз в секунду
    lastTimeEventSent = now
    
    sendEvent(withName: "onPlayerTimeChanged", body: [
      "time": Int(player.time.intValue),             // мс
      "duration": Int(player.media?.length.intValue ?? 0),
      "position": player.position,                   // 0.0 ... 1.0
      "remaining": Int(player.remainingTime?.intValue ?? 0) // мс до конца
    ])
  }

  /// Ошибка воспроизведения (некоторые версии VLCKit вызывают этот метод)
  func mediaPlayerEncounteredError(_ aNotification: Notification!) {
    guard hasListeners else { return }
    sendEvent(withName: "onPlayerError", body: [
      "message": "VLC encountered an error"
    ])
  }
}
