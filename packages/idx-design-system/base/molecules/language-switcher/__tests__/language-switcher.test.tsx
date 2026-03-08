import { LanguageSwitcher } from '@/base/molecules/language-switcher/language-switcher'
import { renderJSON } from 'test-utils'
import { render, screen, fireEvent } from '@testing-library/react'

const languages = [
  { code: 'en', label: 'English' },
  { code: 'fr', label: 'French' },
  { code: 'es', label: 'Spanish' },
  { code: 'it', label: 'Italian' },
]

describe('Language switcher (light)', () => {
  test('renders', () => {
    const json = renderJSON(<LanguageSwitcher languages={languages} />)
    expect(json).toMatchSnapshot()
  })

  test('renders if default language has been set', () => {
    render(
      <LanguageSwitcher
        languages={languages}
        defaultLanguageCode={languages[1].code}
      />,
    )
    expect(
      screen.getByText(languages[1].code.toUpperCase()),
    ).toBeInTheDocument()
  })

  test('uses the first language when default language is not found', () => {
    render(
      <LanguageSwitcher languages={languages} defaultLanguageCode="unknown" />,
    )
    expect(
      screen.getByText(languages[0].code.toUpperCase()),
    ).toBeInTheDocument()
  })

  test('toggles dropdown on click', () => {
    render(<LanguageSwitcher languages={languages} />)
    fireEvent.click(screen.getByText(languages[0].code.toUpperCase())) // Simulate a click on the selected language
    expect(
      screen.getByText(
        languages[1].code.toUpperCase() + ' ' + languages[1].label,
      ),
    ).toBeInTheDocument() // Assuming the next language is in the dropdown
  })

  test('selects a language on dropdown item click', () => {
    render(<LanguageSwitcher languages={languages} />)
    fireEvent.click(screen.getByText(languages[0].code.toUpperCase())) // Simulate a click current language
    fireEvent.click(
      screen.getByText(
        languages[1].code.toUpperCase() + ' ' + languages[1].label,
      ),
    ) // switch to second language
    expect(
      screen.getByText(languages[1].code.toUpperCase()),
    ).toBeInTheDocument() // Check that the selected language is updated
  })

  test('Uses base.1 as color', () => {
    const json = renderJSON(<LanguageSwitcher languages={languages} />)
    expect(json).toHaveStyleRule('color', 'var(--theme-ui-colors-base-1)')
  })
})

describe('Language switcher (dark)', () => {
  test('renders', () => {
    const json = renderJSON(
      <LanguageSwitcher languages={languages} mode="dark" />,
    )
    expect(json).toMatchSnapshot()
  })

  test('Uses base.5 as color', () => {
    const json = renderJSON(
      <LanguageSwitcher languages={languages} mode="dark" />,
    )
    expect(json).toHaveStyleRule('color', 'var(--theme-ui-colors-base-5)')
  })
})
