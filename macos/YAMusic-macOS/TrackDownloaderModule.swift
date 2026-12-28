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

// Модель одного трека для скачивания
struct TrackRequest {
    let urlString: String
    let suggestedName: String
    let metadata: TrackMetadata?
    let artistFolder: String?
}

// MARK: - Чистая логика скачивания

class TrackDownloader: NSObject {
  
  typealias Completion = (_ path: [String]?, _ error: Error?) -> Void
  
  private lazy var session: URLSession = {
    let config = URLSessionConfiguration.default
    config.timeoutIntervalForResource = 300
    config.waitsForConnectivity = true
    return URLSession(configuration: config)
  }()
  
  private var activeTasks: [URLSessionDownloadTask] = []
  
  func download(tracks: [TrackRequest], completion: @escaping Completion) {
    
    guard !tracks.isEmpty else {
      DispatchQueue.main.async {
        completion(nil, NSError(domain: "TrackDownloader",
                                code: -10,
                                userInfo: [NSLocalizedDescriptionKey: "Пустой список треков"]))
      }
      
      return
    }
    
    DispatchQueue.main.async {
      self.presentFolderPanel { folderURL in
        guard let folderURL = folderURL else {
          completion(nil, NSError(domain: "TrackDownloader",
                                  code: -3,
                                  userInfo: [NSLocalizedDescriptionKey: "Пользователь отменил выбор папки"]))
          return
        }
        self.downloadAll(tracks, into: folderURL, completion: completion)
      }
    }
  }
  
  private func downloadAll(_ tracks: [TrackRequest],
                           into folderURL: URL,
                           completion: @escaping Completion) {
    let group = DispatchGroup()
    let lock = NSLock()
    var savedPaths: [String] = []
    var firstError: Error?

    for track in tracks {
      guard let url = URL(string: track.urlString) else {
        lock.lock()
        
        if firstError == nil {
          firstError = NSError(domain: "TrackDownloader",
                               code: -1,
                               userInfo: [NSLocalizedDescriptionKey: "Неверный URL: \(track.urlString)"])
        }
        lock.unlock()
        continue
      }

      group.enter()

      let request = makeRequest(url: url)
      let task = session.downloadTask(with: request) { [weak self] tempURL, response, error in
        defer { group.leave() }

        if let error = error {
          lock.lock()
          if firstError == nil { firstError = error }
          lock.unlock()
          return
        }

        guard let http = response as? HTTPURLResponse,
              (200..<300).contains(http.statusCode) else {
          let code = (response as? HTTPURLResponse)?.statusCode ?? -1
          lock.lock()
          if firstError == nil {
            firstError = NSError(domain: "TrackDownloader",
                                 code: code,
                                 userInfo: [NSLocalizedDescriptionKey: "HTTP \(code) для  \(track.urlString)"])
          }
          lock.unlock()
          return
        }

        guard let tempURL = tempURL,
              FileManager.default.fileExists(atPath: tempURL.path) else {
          lock.lock()
          if firstError == nil {
            firstError = NSError(domain: "TrackDownloader",
                                 code: -2,
                                 userInfo: [NSLocalizedDescriptionKey: "Временный файл не найден"])
          }
          lock.unlock()
          return
        }

        // Метаданные
        if let metadata = track.metadata {
          do {
            try self?.writeMetadata(to: tempURL, metadata: metadata)
          } catch {
            lock.lock()
            if firstError == nil { firstError = error }
            lock.unlock()
            return
          }
        }
        
        // Создаем подпапку артиста
        guard let dest = self?.destinationURL(in: folderURL,
                                               preferredName: track.suggestedName,
                                               artistFolder: track.artistFolder) else { return }

        do {
          try FileManager.default.moveItem(at: tempURL, to: dest)
          lock.lock()
          savedPaths.append(dest.path)
          lock.unlock()
        } catch {
          lock.lock()
          if firstError == nil { firstError = error }
          lock.unlock()
        }
      }

      activeTasks.append(task)
      task.resume()
  }

    group.notify(queue: .main) { [weak self] in
      self?.activeTasks.removeAll()

      if let error = firstError {
        completion(nil, error)
      } else {
        completion(savedPaths, nil)
      }
    }
  }
  
  private func uniqueDestination(in folder: URL, preferredName: String) -> URL? {
    let base = (preferredName as NSString).deletingPathExtension
    let ext = (preferredName as NSString).pathExtension
    var candidate = folder.appendingPathComponent(preferredName)
    var index = 1

    while FileManager.default.fileExists(atPath: candidate.path) {
      let name = ext.isEmpty ? "\(base) (\(index))" : "\(base) (\(index)).\(ext)"
      candidate = folder.appendingPathComponent(name)
      index += 1
    }
    return candidate
  }
  
  private func makeRequest(url: URL) -> URLRequest {
    var request = URLRequest(url: url)
    request.setValue("Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Safari/537.36",
                           forHTTPHeaderField: "User-Agent")
    request.setValue("https://music.yandex.ru/", forHTTPHeaderField: "Referer")
    return request
  }
  
  private func sanitizeFileName(_ name: String) -> String {
    // запрещённые в macOS символы и разделители путей
    let invalid = CharacterSet(charactersIn: "/\\:?%*|\"<>")
    let cleaned = name.components(separatedBy: invalid).joined(separator: "_")
    
    // убираем ведущие точки/пробелы, ограничиваем длину
    let trimmed = cleaned.trimmingCharacters(in: .whitespacesAndNewlines)
    let noDots = String(trimmed.drop(while: { $0 == "." }))
    
    return String(noDots.prefix(100))
  }
  
  private func destinationURL(in folder: URL,
                              preferredName: String,
                              artistFolder: String?) -> URL? {
    var targetFolder = folder

    if let raw = artistFolder?.trimmingCharacters(in: .whitespacesAndNewlines),
        !raw.isEmpty {
        let safeName = sanitizeFileName(raw)
        if !safeName.isEmpty {
            targetFolder = folder.appendingPathComponent(safeName, isDirectory: true)
            do {
                try FileManager.default.createDirectory(
                      at: targetFolder,
                      withIntermediateDirectories: true
                  )
            } catch {
                return nil
            }
        }
      }

    return uniqueDestination(in: targetFolder, preferredName: preferredName)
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

  private func presentFolderPanel(completion: @escaping (URL?) -> Void) {
    let panel = NSOpenPanel()
    panel.canChooseFiles = false
    panel.canChooseDirectories = true
    panel.canCreateDirectories = true
    panel.allowsMultipleSelection = false
    panel.title = "Выберите папку для сохранения треков"
    panel.prompt = "Сохранить сюда"

    panel.begin { result in
      completion(result == .OK ? panel.url : nil)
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
    func downloadTracks(_ tracksArray: NSArray,
                       resolver resolve: @escaping RCTPromiseResolveBlock,
                       rejecter reject: @escaping RCTPromiseRejectBlock) {
      
      var requests: [TrackRequest] = []
      
      for case let dict as NSDictionary in tracksArray {
        let url = (dict["url"] as? String) ?? ""
        let rawName = (dict["name"] as? String) ?? ""
        let name = rawName.isEmpty ? "track.m4a" : rawName
        let metadataDict = dict["metadata"] as? [String: Any]

        let metadata: TrackMetadata? = metadataDict.map {
            TrackMetadata(
              artist: $0["artist"] as? String,
              album: $0["album"] as? String,
              composer: $0["composer"] as? String,
              year: $0["year"] as? Int
            )
        }
        
        let artistFolder = metadata?.artist

        requests.append(TrackRequest(
          urlString: url,
          suggestedName: name,
          metadata: metadata,
          artistFolder: artistFolder
        ))
      }
      
      downloader.download(tracks: requests) { paths, error in
        if let paths = paths {
          resolve(paths)
        } else {
          let err = error ?? NSError(domain: "TrackDownloaderModule",
                                     code: -1,
                                    userInfo: [NSLocalizedDescriptionKey: "Неизвестная ошибка"])
          reject("DOWNLOAD_FAILED", err.localizedDescription, err)
        }
      }
    }
}
