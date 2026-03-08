import { useState } from 'react'
import { Div } from '@idx/design-system/base/atoms/grid/div'
import { Flex } from '@/base/atoms/grid/flex'
import { ColorModesType } from '@/base/atoms/colour/utils/colour'

import { ActionButton, Button } from '@/base/molecules/buttons/buttons'

type LanguageSwitcherType = {
  mode?: ColorModesType
  defaultLanguageCode?: string
  languages: {
    code: string
    label: string
  }[]
}

export const LanguageSwitcher = ({
  mode = 'light',
  defaultLanguageCode = 'en',
  languages,
}: LanguageSwitcherType) => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false)

  const [selectedLanguage, setSelectedLanguage] = useState(
    languages.find((lang) => lang.code === defaultLanguageCode) || languages[0],
  )

  const handleLanguageChange = (language: { code: string; label: string }) => {
    setSelectedLanguage(language)
    setIsDropdownOpen(false)
  }

  const toggleDropdown = () => {
    setIsDropdownOpen(!isDropdownOpen)
  }

  return (
    <Div variant={`language-switcher-${mode}`}>
      <Flex
        className="custom-dropdown"
        styles={{
          display: 'inline-flex',
          justifyContent: 'flex-start',
          alignItems: 'flex-end',
        }}
      >
        <Flex className="selected-option">
          <Button
            onClick={toggleDropdown}
            iconRight={isDropdownOpen ? 'chevron_up' : 'chevron_down'}
            variant={`language-switcher-button-${mode}`}
          >
            {selectedLanguage.code.toUpperCase()}
          </Button>
        </Flex>
        {isDropdownOpen && (
          <Flex className="dropdown-list">
            {languages.map((language) => {
              return (
                <ActionButton
                  key={language.code}
                  title={'Select language'}
                  className={selectedLanguage === language ? 'active' : ''}
                  variant={`language-switcher-link-${mode}`}
                  onClick={() => handleLanguageChange(language)}
                >
                  {language.code.toUpperCase() + ' ' + language.label}
                </ActionButton>
              )
            })}
          </Flex>
        )}
      </Flex>
    </Div>
  )
}
