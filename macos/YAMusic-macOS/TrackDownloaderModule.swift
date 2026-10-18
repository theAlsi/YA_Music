import Foundation
import AppKit
import AudioMarker

// Модель метаданных

struct TrackMetadata {
    let artist: String?
    let album: String?
    let composer: String?
    let year: Int?
}

// MARK: - Чистая логика скачивания

class TrackDownloader: NSObject {

    typealias Completion = (_ path: String?, _ error: Error?) -> Void

    private lazy var session: URLSession = {
        let config = URLSessionConfiguration.default
        config.timeoutIntervalForResource = 300
        config.waitsForConnectivity = true
        return URLSession(configuration: config)
    }()

    private var activeTasks: [URLSessionDownloadTask] = []

    func download(urlString: String,
                  suggestedName: String = "track.m4a",
                  metadata: TrackMetadata? = nil,
                  completion: @escaping Completion) {

        guard let url = URL(string: urlString) else {
            DispatchQueue.main.async {
                completion(nil, NSError(domain: "TrackDownloader",
                                        code: -1,
                                        userInfo: [NSLocalizedDescriptionKey: "Неверный URL"]))
            }
            return
        }

        var request = URLRequest(url: url)
        request.setValue("Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Safari/537.36",
                         forHTTPHeaderField: "User-Agent")
        request.setValue("https://music.yandex.ru/", forHTTPHeaderField: "Referer")

        let task = session.downloadTask(with: request) { [weak self] tempURL, response, error in

            defer { self?.activeTasks.removeAll() }

            if let error = error {
                DispatchQueue.main.async { completion(nil, error) }
                return
            }

            guard let http = response as? HTTPURLResponse,
                  (200..<300).contains(http.statusCode) else {
                let code = (response as? HTTPURLResponse)?.statusCode ?? -1
                DispatchQueue.main.async {
                    completion(nil, NSError(domain: "TrackDownloader",
                                            code: code,
                                            userInfo: [NSLocalizedDescriptionKey: "HTTP \(code)"]))
                }
                return
            }

            guard let tempURL = tempURL,
                  FileManager.default.fileExists(atPath: tempURL.path) else {
                DispatchQueue.main.async {
                    completion(nil, NSError(domain: "TrackDownloader",
                                            code: -2,
                                            userInfo: [NSLocalizedDescriptionKey: "Временный файл не найден"]))
                }
                return
            }
          
            // Если метаданные переданы — записываем их во временный файл
            if let metadata = metadata {
              do {
                try self?.writeMetadata(to: tempURL, metadata: metadata)
              } catch {
                DispatchQueue.main.async { completion(nil, error) }
                return
              }
            }
          
          print()

            DispatchQueue.main.async {
                self?.presentSavePanel(tempURL: tempURL,
                                       suggestedName: suggestedName,
                                       completion: completion)
            }
        }

        activeTasks.append(task)
        task.resume()
    }
  
    // MARK: - Запись тегов через AudioMarker

    private func writeMetadata(to fileURL: URL, metadata: TrackMetadata) throws {
      let engine = AudioMarkerEngine()
      var info = AudioFileInfo()

      if let artist = metadata.artist {
        info.metadata.artist = artist
      }
      if let album = metadata.album {
        info.metadata.album = album
      }
      if let composer = metadata.composer {
        info.metadata.composer = composer
      }
      if let year = metadata.year {
        info.metadata.year = year
      }

      // Перезаписываем файл с новыми метаданными (аудио-поток не перекодируется)
      try engine.write(info, to: fileURL)
    }

    private func presentSavePanel(tempURL: URL,
                                  suggestedName: String,
                                  completion: @escaping Completion) {
      
      let panel = NSSavePanel()
        panel.canCreateDirectories = true
        panel.title = "Сохранить трек"
        panel.nameFieldStringValue = suggestedName

        panel.begin { result in
              guard result == .OK, let destinationURL = panel.url else {
                  try? FileManager.default.removeItem(at: tempURL)
                  completion(nil, NSError(domain: "TrackDownloader",
                                          code: -3,
                                          userInfo: [NSLocalizedDescriptionKey: "Пользователь отменил сохранение"]))
                  return
              }

              do {
                  if FileManager.default.fileExists(atPath: destinationURL.path) {
                      try FileManager.default.removeItem(at: destinationURL)
                  }
                  try FileManager.default.moveItem(at: tempURL, to: destinationURL)
                  completion(destinationURL.path, nil)
              } catch {
                  completion(nil, error)
              }
          }
    }
}

// MARK: - React Native модуль-обёртка

@objc(TrackDownloaderModule)
class TrackDownloaderModule: NSObject {

    private let downloader = TrackDownloader()

    @objc
    static func requiresMainQueueSetup() -> Bool {
        return false
    }

    @objc
    func downloadTrack(_ urlString: String,
                       suggestedName: NSString,
                       metadata: NSDictionary?,
                       resolver resolve: @escaping RCTPromiseResolveBlock,
                       rejecter reject: @escaping RCTPromiseRejectBlock) {
      
        let name = (suggestedName.length > 0) ? (suggestedName as String) : "track.m4a"
      
        // Парсим метаданные из JS-объекта
        let trackMetadata: TrackMetadata? = {
          guard let dict = metadata as? [String: Any] else { return nil }
          return TrackMetadata(
              artist: dict["artist"] as? String,
              album: dict["album"] as? String,
              composer: dict["composer"] as? String,
              year: dict["year"] as? Int
          )
        }()

        downloader.download(urlString: urlString, suggestedName: name, metadata: trackMetadata) { path, error in
            if let path = path {
                resolve(path)
            } else {
                let err = error ?? NSError(
                    domain: "TrackDownloaderModule",
                    code: -1,
                    userInfo: [NSLocalizedDescriptionKey: "Неизвестная ошибка"]
                )
                reject("DOWNLOAD_FAILED", err.localizedDescription, err)
            }
        }
    }
}
