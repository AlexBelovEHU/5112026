import BuggyWidget from './buggyWidget';
import ErrorBoundary from './errorBoundary';
function Grid() {

    return <div>
        <div className="zone">
            <h3>Zone A — card isolation</h3>
            <ErrorBoundary name="widget-1"><BuggyWidget name="widget-1" /></ErrorBoundary>
            <ErrorBoundary name="widget-2"><BuggyWidget name="widget-2" /></ErrorBoundary>
            <ErrorBoundary name="widget-3"><BuggyWidget name="widget-3" /></ErrorBoundary>
            <ErrorBoundary name="widget-4"><BuggyWidget name="widget-4" /></ErrorBoundary>
        </div>

        {/* Zone B — zone boundary, NO card-level boundaries */}
        <div className="zone">
            <h3>Zone B — zone isolation</h3>
            <ErrorBoundary name="Zone B">
                <BuggyWidget name="widget-5" />
                <BuggyWidget name="widget-6" />
                <BuggyWidget name="widget-7" />
                <BuggyWidget name="widget-8" />
            </ErrorBoundary>
        </div>

        {/* Zone C — zone boundary, NO card-level boundaries */}
        <div className="zone">
            <h3>Zone C — zone isolation</h3>
            <ErrorBoundary name="Zone C">
                <BuggyWidget name="widget-9" />
                <BuggyWidget name="widget-10" />
                <BuggyWidget name="widget-11" />
                <BuggyWidget name="widget-12" />
            </ErrorBoundary>
        </div>
    </div>;

}
export default Grid;