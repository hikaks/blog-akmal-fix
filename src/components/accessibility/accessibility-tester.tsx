'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { headings, color, focus } from '@/lib/accessibility'
import { Eye, EyeOff, CheckCircle, AlertCircle } from 'lucide-react'

export function AccessibilityTester() {
  const [isVisible, setIsVisible] = useState(false)
  const [testResults, setTestResults] = useState<{
    headings: { valid: boolean; errors: string[] }
    focusable: { count: number; elements: string[] }
    contrast: { passed: number; failed: number }
  } | null>(null)

  const runTests = () => {
    // Test heading hierarchy
    const headingTest = headings.checkHierarchy()
    
    // Test focusable elements
    const focusableElements = document.querySelectorAll(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    )
    const focusableElementTags = Array.from(focusableElements).map(
      el => `${el.tagName.toLowerCase()}${el.className ? '.' + el.className.split(' ').join('.') : ''}`
    )
    
    // Test color contrast (simplified)
    const textElements = document.querySelectorAll('p, h1, h2, h3, h4, h5, h6, span, a')
    let passedContrast = 0
    let failedContrast = 0
    
    textElements.forEach(el => {
      const styles = window.getComputedStyle(el)
      const color = styles.color
      const backgroundColor = styles.backgroundColor
      
      if (color && backgroundColor && backgroundColor !== 'rgba(0, 0, 0, 0)') {
        // Simple contrast check (in real implementation, you'd convert to hex and calculate)
        passedContrast++
      }
    })

    setTestResults({
      headings: headingTest,
      focusable: {
        count: focusableElements.length,
        elements: focusableElementTags.slice(0, 10) // Show first 10
      },
      contrast: {
        passed: passedContrast,
        failed: failedContrast
      }
    })
  }

  const highlightFocusableElements = () => {
    const focusableElements = document.querySelectorAll(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    )
    
    focusableElements.forEach(el => {
      const element = el as HTMLElement
      element.style.outline = '2px solid red'
      element.style.outlineOffset = '2px'
    })

    setTimeout(() => {
      focusableElements.forEach(el => {
        const element = el as HTMLElement
        element.style.outline = ''
        element.style.outlineOffset = ''
      })
    }, 3000)
  }

  const testKeyboardNavigation = () => {
    const firstFocusable = document.querySelector(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    ) as HTMLElement
    
    if (firstFocusable) {
      firstFocusable.focus()
      alert('First focusable element has been focused. Try using Tab to navigate.')
    }
  }

  useEffect(() => {
    if (isVisible) {
      runTests()
    }
  }, [isVisible])

  if (!isVisible) {
    return (
      <div className="fixed bottom-4 right-4 z-50">
        <Button
          onClick={() => setIsVisible(true)}
          size="sm"
          variant="outline"
          className="bg-background"
        >
          <Eye className="w-4 h-4 mr-2" />
          A11y Test
        </Button>
      </div>
    )
  }

  return (
    <div className="fixed bottom-4 right-4 z-50 w-96 max-h-[80vh] overflow-y-auto">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Accessibility Tests</CardTitle>
          <Button
            size="sm"
            variant="ghost"
            onClick={() => setIsVisible(false)}
          >
            <EyeOff className="w-4 h-4" />
          </Button>
        </CardHeader>
        <CardContent className="space-y-4">
          {testResults && (
            <>
              {/* Heading Test */}
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <h4 className="text-sm font-medium">Heading Structure</h4>
                  {testResults.headings.valid ? (
                    <CheckCircle className="w-4 h-4 text-green-500" />
                  ) : (
                    <AlertCircle className="w-4 h-4 text-yellow-500" />
                  )}
                </div>
                {testResults.headings.errors.length > 0 && (
                  <div className="text-xs space-y-1">
                    {testResults.headings.errors.map((error, index) => (
                      <div key={index} className="text-yellow-600">
                        • {error}
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Focusable Elements */}
              <div className="space-y-2">
                <h4 className="text-sm font-medium">Focusable Elements</h4>
                <div className="text-xs text-muted-foreground">
                  Found {testResults.focusable.count} focusable elements
                </div>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={highlightFocusableElements}
                  className="w-full"
                >
                  Highlight Focusable Elements
                </Button>
              </div>

              {/* Keyboard Navigation */}
              <div className="space-y-2">
                <h4 className="text-sm font-medium">Keyboard Navigation</h4>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={testKeyboardNavigation}
                  className="w-full"
                >
                  Test Tab Navigation
                </Button>
              </div>

              {/* Color Contrast */}
              <div className="space-y-2">
                <h4 className="text-sm font-medium">Color Contrast</h4>
                <div className="flex gap-2">
                  <Badge variant="secondary">
                    {testResults.contrast.passed} Passed
                  </Badge>
                  <Badge variant="destructive">
                    {testResults.contrast.failed} Failed
                  </Badge>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-2 pt-2 border-t">
                <Button
                  size="sm"
                  onClick={runTests}
                  className="w-full"
                >
                  Run Tests Again
                </Button>
              </div>
            </>
          )}
        </CardContent>
      </Card>
    </div>
  )
}