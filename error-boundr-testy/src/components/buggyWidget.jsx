import React from 'react';
class BuggyWidget extends React.Component {
    constructor(props) {
        super(props);
        this.state = { shouldThrow: false };
        this.timer = null;
    }
    componentDidMount() {
        const delay = 2000 + Math.random() * 8000;
        this.timer = setTimeout(() => {
            this.setState({ shouldThrow: true });
        }, delay);
    }
    componentWillUnmount() {
        clearTimeout(this.timer);
    }
    render() {
        if (this.state.shouldThrow) throw new Error('Widget failure');
        return <div>Running fine...</div>;
    }
}
export default BuggyWidget;