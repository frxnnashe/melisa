// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest'
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import Hero from './Hero'
import { heroImages } from '../data/siteContent'

afterEach(() => {
  cleanup()
  vi.useRealTimers()
  vi.unstubAllGlobals()
})

describe('Hero', () => {
  it('rotates through the cover photos even when reduced motion is enabled', () => {
    vi.useFakeTimers()
    vi.stubGlobal('matchMedia', () => ({ matches: true }))
    const { container, unmount } = render(<Hero />)
    const image = () => container.querySelector('header > img')

    expect(image()).toHaveAttribute('src', heroImages[0])
    for (let index = 1; index <= heroImages.length; index += 1) {
      act(() => vi.advanceTimersByTime(6000))
      expect(image()).toHaveAttribute('src', heroImages[index % heroImages.length])
    }
    expect(heroImages[0]).not.toBe('/hero/hero-1.webp')
    unmount()
    expect(vi.getTimerCount()).toBe(0)
  })

  it('shows the approved introduction and Instagram action', () => {
    render(<Hero />)

    expect(
      screen.getByRole('heading', { level: 1, name: 'Melisa Santa Cruz' }),
    ).toBeInTheDocument()
    expect(
      screen.getByText(/viajo a donde el amor y el arte me lleven/i),
    ).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /instagram/i })).toHaveAttribute(
      'href',
      'https://www.instagram.com/fotosmelisasantacruz/',
    )
  })

  it('announces the mobile menu state', () => {
    render(<Hero />)
    const menuButton = screen.getByRole('button', { name: /abrir menu/i })

    expect(menuButton).toHaveAttribute('aria-expanded', 'false')
    fireEvent.click(menuButton)
    expect(menuButton).toHaveAttribute('aria-expanded', 'true')
  })

  it('keeps keyboard focus inside the open mobile menu', () => {
    const { container } = render(<Hero />)
    const menuButton = screen.getByRole('button', { name: /abrir menu/i })
    fireEvent.click(menuButton)

    const mobileLinks = container.querySelectorAll('#mobile-navigation a')
    const lastLink = mobileLinks[mobileLinks.length - 1]
    lastLink.focus()
    fireEvent.keyDown(document, { key: 'Tab' })

    expect(menuButton).toHaveFocus()
  })

  it('restores focus to the menu button when Escape closes the menu', () => {
    const { container } = render(<Hero />)
    const menuButton = screen.getByRole('button', { name: /abrir menu/i })
    fireEvent.click(menuButton)

    container.querySelector('#mobile-navigation a').focus()
    fireEvent.keyDown(document, { key: 'Escape' })

    expect(menuButton).toHaveFocus()
    expect(menuButton).toHaveAttribute('aria-expanded', 'false')
  })

  it('closes the navigation when clicking outside it', () => {
    render(<Hero />)
    const button = screen.getByRole('button', { name: /abrir menu/i })
    fireEvent.click(button)
    fireEvent.pointerDown(document.body)
    expect(button).toHaveAttribute('aria-expanded', 'false')
  })

})
