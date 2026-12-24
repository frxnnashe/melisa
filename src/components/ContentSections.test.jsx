// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, beforeAll, describe, expect, it } from 'vitest'
import About from './About'
import Contact from './Contact'
import DroneSection from './DroneSection'
import Services from './Services'

beforeAll(() => {
  class IntersectionObserverMock {
    observe() {}
    unobserve() {}
    disconnect() {}
  }

  window.IntersectionObserver = IntersectionObserverMock
})

afterEach(cleanup)

describe('content sections', () => {
  it('shows the approved prices and services', () => {
    render(<Services />)

    expect(screen.getByText('Desde USD 450')).toBeInTheDocument()
    expect(screen.getByText('Desde USD 200')).toBeInTheDocument()
    expect(screen.getByText('Desde USD 250')).toBeInTheDocument()
    expect(screen.getByText('Bodas íntimas o elopements.')).toBeInTheDocument()
  })

  it('uses the professional presentation from the PDF', () => {
    render(<About />)

    expect(
      screen.getByRole('heading', { name: 'Melisa Santa Cruz, Fotógrafa Profesional' }),
    ).toBeInTheDocument()
    expect(screen.getByText(/llenos de emociones a través del arte/i)).toBeInTheDocument()
  })

  it('provides a labelled contact form and complete contact data', () => {
    render(<Contact />)

    expect(screen.getByLabelText('Nombre completo')).toBeInTheDocument()
    expect(screen.getByText(/comentanos la experiencia que imaginás/)).toBeInTheDocument()
    expect(screen.getByLabelText('Email')).toBeInTheDocument()
    expect(screen.getByLabelText('Servicio')).toBeInTheDocument()
    expect(screen.getByText(/Bariloche, Patagonia, Argentina/i)).toBeInTheDocument()
    expect(screen.getByText('+54 9 3541-521405')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Enviar por WhatsApp' })).toBeInTheDocument()
  })

  it('only loads a video when the visitor chooses to play it', () => {
    const { container } = render(<DroneSection />)
    expect(container.querySelector('video')).toBeNull()
    expect(screen.getByRole('link', { name: 'Conocer el proyecto' })).toHaveAttribute('href', 'https://achconstrucciones.com.ar/')
    expect(screen.getAllByRole('button', { name: /^Reproducir/ })).toHaveLength(8)
    fireEvent.click(screen.getByRole('button', { name: 'Reproducir Yagra' }))
    expect(container.querySelectorAll('video')).toHaveLength(1)
    expect(container.querySelector('video')).toHaveAttribute('preload', 'metadata')
    expect(container.querySelector('source')).toHaveAttribute('type', 'video/mp4')
  })
})
