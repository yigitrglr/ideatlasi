import { Component, type ErrorInfo, type ReactNode } from 'react'
import { Button } from '@/components/ui/button'

interface ErrorBoundaryProps {
  children: ReactNode
  fallbackTitle?: string
  onReset?: () => void
}

interface ErrorBoundaryState {
  hasError: boolean
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('ErrorBoundary caught:', error, info.componentStack)
  }

  private handleReset = () => {
    this.setState({ hasError: false })
    this.props.onReset?.()
  }

  render() {
    if (this.state.hasError) {
      return (
        <div
          role="alert"
          className="min-h-[40vh] flex flex-col items-center justify-center gap-4 p-6 text-center bg-background"
        >
          <h2 className="text-lg font-semibold">
            {this.props.fallbackTitle ?? 'Bir şeyler ters gitti'}
          </h2>
          <p className="text-sm text-muted-foreground max-w-md">
            Beklenmeyen bir hata oluştu. Sayfayı yenileyebilir veya ana menüye dönebilirsiniz.
          </p>
          <div className="flex flex-wrap justify-center gap-2">
            <Button type="button" onClick={() => globalThis.location.reload()}>
              Yenile
            </Button>
            <Button type="button" variant="outline" onClick={this.handleReset}>
              Tekrar dene
            </Button>
            <Button
              type="button"
              variant="ghost"
              onClick={() => { globalThis.location.href = import.meta.env.BASE_URL }}
            >
              Ana menü
            </Button>
          </div>
        </div>
      )
    }

    return this.props.children
  }
}
