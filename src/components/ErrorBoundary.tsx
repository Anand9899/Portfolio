import { Component, type ErrorInfo, type ReactNode } from 'react'

interface ErrorBoundaryProps {
  children: ReactNode
}

interface ErrorBoundaryState {
  hasError: boolean
}

/**
 * Catches unexpected runtime errors inside section trees and provides
 * a recoverable fallback screen instead of unmounting the entire portfolio.
 */
class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  public state: ErrorBoundaryState = { hasError: false }

  public static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true }
  }

  public componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Portfolio section render error:', error, info)
  }

  private handleReset = () => {
    this.setState({ hasError: false })
  }

  public render() {
    if (this.state.hasError) {
      return (
        <section className="section-wrapper" role="alert">
          <div className="projects-empty-state">
            <div className="empty-icon">⚠️</div>
            <h3>Something went wrong loading this section</h3>
            <p>Please refresh or reset the view to continue browsing the portfolio.</p>
            <button type="button" className="reset-filter-btn" onClick={this.handleReset}>
              Retry Section
            </button>
          </div>
        </section>
      )
    }

    return this.props.children
  }
}

export default ErrorBoundary
