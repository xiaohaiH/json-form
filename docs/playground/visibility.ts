/** 预览持续可见 1 秒后才启动, 滚出后不卸载已运行的示例 */
export function startWhenVisible(target: Element, start: () => void): () => void {
    const delay = 1000;

    if (typeof IntersectionObserver === 'undefined') {
        // 旧浏览器定期检查视口, 同样等待连续可见满一秒
        let visibleSince: number | undefined;
        const timer = setInterval(() => {
            const rect = target.getBoundingClientRect();
            if (!target.isConnected || rect.width <= 0 || rect.height <= 0
                || rect.bottom <= 0 || rect.right <= 0 || rect.top >= window.innerHeight || rect.left >= window.innerWidth) {
                visibleSince = undefined;
                return;
            }
            const now = performance.now();
            visibleSince ??= now;
            if (now - visibleSince < delay) return;
            clearInterval(timer);
            start();
        }, 100);
        return () => clearInterval(timer);
    }

    let timer: ReturnType<typeof setTimeout> | undefined;
    let checking = false;
    const observer = new IntersectionObserver((entries) => {
        const entry = entries.at(-1);
        if (!entry) return;
        if (entries.some((record) => !record.isIntersecting || record.intersectionRatio <= 0)) {
            clearTimeout(timer);
            timer = undefined;
            checking = false;
        }
        if (!entry.isIntersecting || entry.intersectionRatio <= 0) return;
        if (checking) {
            observer.disconnect();
            start();
            return;
        }
        if (timer !== undefined) return;
        timer = setTimeout(() => {
            timer = undefined;
            // 重新观察以获取当前交集, 不使用一秒前的可见状态
            const pending = observer.takeRecords();
            observer.unobserve(target);
            checking = !pending.some((record) => !record.isIntersecting || record.intersectionRatio <= 0);
            observer.observe(target);
        }, delay);
    }, { threshold: Number.EPSILON });
    observer.observe(target);
    return () => {
        clearTimeout(timer);
        observer.disconnect();
    };
}
