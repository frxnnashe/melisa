// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import Portfolio from './Portfolio'

afterEach(cleanup)

describe('Portfolio', () => {
  it('renders the PDF categories and the approved wedding selection', () => {
    render(<Portfolio />)

    expect(screen.getByRole('tab', { name: 'Historias de Bodas' })).toBeInTheDocument()
    expect(screen.getByRole('tab', { name: 'Sesiones y Retratos' })).toBeInTheDocument()
    expect(screen.getByRole('tab', { name: 'Cobertura de eventos' })).toBeInTheDocument()
    expect(screen.getByRole('tab', { name: 'Arquitectura y Gastronomía' })).toBeInTheDocument()
    expect(screen.getByRole('tab', { name: 'Video & Dron Cinematográfico' })).toBeInTheDocument()

    expect(screen.getByText('Sol & Darko')).toBeInTheDocument()
    expect(screen.getAllByAltText(/Ailen & Otto/)).toHaveLength(4)
    expect(screen.queryByText('Willi & Mili')).not.toBeInTheDocument()
    expect(screen.getByText('Marcelo & Michelli')).toBeInTheDocument()
    expect(screen.getByText('Emma & Dante')).toBeInTheDocument()
    expect(screen.queryByText('Taty & Eloy')).not.toBeInTheDocument()
    expect(screen.queryByText('Maxi & Cami')).not.toBeInTheDocument()
    expect(screen.queryByText('Natalia & Pablo')).not.toBeInTheDocument()

    const firstImage = screen.getByAltText(/Sol & Darko, boda.*fotografía 1/i)
    expect(firstImage).toHaveAttribute('srcset')
    expect(firstImage.getAttribute('srcset')).toContain('/responsive/')
  })

  it('renders only the active category content', () => {
    render(<Portfolio />)

    fireEvent.click(screen.getByRole('tab', { name: 'Sesiones y Retratos' }))
    expect(
      screen.getByText(/tours fotográficos, books y pedidas de mano/i),
    ).toBeInTheDocument()
    expect(screen.queryByText('Sol & Darko')).not.toBeInTheDocument()
    expect(screen.getAllByAltText(/Willi & Mili/)).toHaveLength(6)
    expect(screen.getByText('Circuito Chico, Bariloche')).toBeInTheDocument()
  })

  it('supports arrow-key navigation between tabs', () => {
    render(<Portfolio />)
    const firstTab = screen.getByRole('tab', { name: 'Historias de Bodas' })

    firstTab.focus()
    fireEvent.keyDown(firstTab, { key: 'ArrowRight' })

    const secondTab = screen.getByRole('tab', { name: 'Sesiones y Retratos' })
    expect(secondTab).toHaveAttribute('aria-selected', 'true')
    expect(secondTab).toHaveFocus()
  })

  it('opens the category selected from the navigation', () => {
    render(<Portfolio />)
    fireEvent(window, new CustomEvent('portfolio-category', { detail: 'retratos' }))
    expect(screen.getByRole('tab', { name: 'Sesiones y Retratos' })).toHaveAttribute('aria-selected', 'true')
    expect(screen.queryByText('Sol & Darko')).not.toBeInTheDocument()
  })
})
