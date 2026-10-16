import AppKit

@objc(HoverTrackingView)
class HoverTrackingView: NSView {
    // Это событие мы будем вызывать при изменении состояния наведения
    @objc var onHoverChanged: RCTDirectEventBlock?

    private var trackingArea: NSTrackingArea?
    private var lastReportedHover = false

    override func updateTrackingAreas() {
        super.updateTrackingAreas()
        
        // Всегда удаляем старую область и создаём новую
        // Это ключевой момент для стабильности
        if let existing = trackingArea {
            removeTrackingArea(existing)
        }
        
        // Создаём новую область, которая покрывает весь visibleRect
        // Опция .inVisibleRect автоматически обновляет размер при изменении bounds
        let newTrackingArea = NSTrackingArea(
            rect: .zero, // игнорируется при .inVisibleRect
            options: [.mouseEnteredAndExited, .activeAlways, .inVisibleRect],
            owner: self,
            userInfo: nil
        )
        
        addTrackingArea(newTrackingArea)
        trackingArea = newTrackingArea
        
        // ВАЖНО: сразу после создания/пересоздания области
        // проверяем реальное положение курсора, чтобы синхронизировать состояние
        reconcileCurrentPointerLocation()
    }

    override func mouseEntered(with event: NSEvent) {
        reconcileCurrentPointerLocation()
    }

    override func mouseExited(with event: NSEvent) {
        reportHover(false)
    }

    // Этот метод проверяет, где сейчас курсор, и обновляет состояние
    // Он решает проблему "отваливания", когда система не присылает события
    private func reconcileCurrentPointerLocation() {
        guard let window = self.window else {
            reportHover(false)
            return
        }
        
        let locationInWindow = window.mouseLocationOutsideOfEventStream
        let locationInView = self.convert(locationInWindow, from: nil)
        
        reportHover(self.bounds.contains(locationInView), force: true)
    }

    private func reportHover(_ hovering: Bool, force: Bool = false) {
        // Не спамим JS, если состояние не изменилось
        guard force || hovering != lastReportedHover else { return }
        
        lastReportedHover = hovering
        onHoverChanged?(["isHovering": hovering])
    }
}
