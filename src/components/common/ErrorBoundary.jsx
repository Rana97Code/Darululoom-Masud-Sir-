import { Component } from 'react';
import ErrorPage from '../../pages/ErrorPage';

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, errorKey: 0 };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    console.error('500 ErrorBoundary caught:', error, info);
  }

  handleReset = () => {
    this.setState((prev) => ({ hasError: false, errorKey: prev.errorKey + 1 }));
    if (typeof this.props.onReset === 'function') {
      this.props.onReset();
    }
  };

  render() {
    if (this.state.hasError) {
      return <ErrorPage key={this.state.errorKey} code={500} onRetry={this.handleReset} />;
    }
    return this.props.children;
  }
}