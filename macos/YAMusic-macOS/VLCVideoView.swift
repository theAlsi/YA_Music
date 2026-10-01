import AppKit
import VLCKit

@objc(VLCVideoView)
class VLCVideoView: NSView {

    // VLCKit часто использует VLCVideoView или просто NSView для drawable
    private let videoView = NSView()
    private var mediaListPlayer: VLCMediaListPlayer?
    private var currentURL: URL?

    override init(frame frameRect: NSRect) {
        super.init(frame: frameRect)
        setupPlayer()
    }

    required init?(coder: NSCoder) {
        super.init(coder: coder)
        setupPlayer()
    }

    private func setupPlayer() {
        // Добавляем подвью для видео
        videoView.frame = self.bounds
        videoView.autoresizingMask = [.width, .height]
        self.addSubview(videoView)

        // Привязываем плеер к этому View
      mediaListPlayer = VLCMediaListPlayer(drawable: videoView)
      mediaListPlayer?.mediaPlayer.delegate = self
    }

    // Метод для установки ссылки (будет вызываться из JS)
    @objc func setSource(_ source: String) {
        guard !source.isEmpty, let url = URL(string: source) else {
          stopPlayback()
          return
        }
      
        currentURL = url
        
        let media = VLCMedia(url: url)
        let mediaList = VLCMediaList()
        
        mediaList.add(media)
      
        mediaListPlayer?.mediaList = mediaList
        mediaListPlayer?.repeatMode = .repeatCurrentItem
        mediaListPlayer?.play(media)
    }
  
    private func stopPlayback() {
      currentURL = nil
      mediaListPlayer?.stop()
      mediaListPlayer?.mediaList = nil
    }

    // Обновляем размеры при изменении
    override func layout() {
        super.layout()
        videoView.frame = self.bounds
    }
}

extension VLCVideoView: VLCMediaPlayerDelegate {
    
    // Отслеживаем изменение состояния
    func mediaPlayerStateChanged(_ aNotification: Notification!) {
        guard let player = aNotification.object as? VLCMediaPlayer else { return }
              
        // Если видео закончилось — перезапускаем вручную (обходной путь)
      if player.state.rawValue == 6 {
        mediaListPlayer?.play()
      }
    }
}
