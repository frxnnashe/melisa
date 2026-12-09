// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import ArtSection from './ArtSection'

afterEach(cleanup)

describe('ArtSection', () => {
  it('opens the selected work in a gallery and restores focus when closed', () => {
    render(<ArtSection />)
    const button = screen.getByRole('button', { name: /Ampliar Doorways.*fotografía 1/i })
    button.focus()
    fireEvent.click(button)
    expect(screen.getByRole('dialog', { name: 'Visor de fotografías' })).toBeInTheDocument()
    fireEvent.keyDown(document, { key: 'Escape' })
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    expect(button).toHaveFocus()
  })
})
