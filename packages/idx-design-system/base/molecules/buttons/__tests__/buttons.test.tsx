import {
  Button,
  SimpleLinkButton,
  DownloadButton,
  BackButton,
  PlayButton,
  NextButton,
  LoadMoreButton,
  CloseButton,
  SearchButton,
  CopyLinkButton,
  PauseButton,
  SubmitButton,
  ExternalLinkButton,
  TextLink,
} from '@/base/molecules/buttons/buttons'
import { renderJSON } from 'test-utils'
import React from 'react'

describe('Buttons (Light)', () => {
  test('renders', () => {
    const json = renderJSON(<Button>Text</Button>)
    expect(json).toMatchSnapshot()
  })
  test('has the correct padding', () => {
    const json = renderJSON(<Button>Text</Button>)
    expect(json).toHaveStyleRule(
      'padding-left',
      'clamp(12px, calc(12px + calc(0.004807692307692308 * (100vw - 768px))), 16px)',
    )
    expect(json).toHaveStyleRule(
      'padding-right',
      'clamp(12px, calc(12px + calc(0.004807692307692308 * (100vw - 768px))), 16px)',
    )
    expect(json).toHaveStyleRule(
      'padding-top',
      'clamp(8px, calc(8px + calc(0.004807692307692308 * (100vw - 768px))), 12px)',
    )
    expect(json).toHaveStyleRule(
      'padding-bottom',
      'clamp(8px, calc(8px + calc(0.004807692307692308 * (100vw - 768px))), 12px)',
    )
  })
  test('defaults to primary variant', () => {
    const json = renderJSON(<Button>Text</Button>)
    expect(json).toHaveStyleRule(
      'background-color',
      'var(--theme-ui-colors-base-1)',
    )
    expect(json).toHaveStyleRule('color', 'var(--theme-ui-colors-base-5)', {
      target: '.label-button',
    })
    expect(json).not.toHaveStyleRule('outline', '2px solid')
  })
  test('primary variant has hover state', () => {
    const json = renderJSON(<Button>Text</Button>)
    expect(json).toHaveStyleRule(
      'background-color',
      'var(--theme-ui-colors-base-2)',
      {
        target: ':hover',
      },
    )
    expect(json).not.toHaveStyleRule('outline', null, { target: ':hover' })
  })
  test('primary variant has focus state', () => {
    const json = renderJSON(<Button>Text</Button>)
    expect(json).toHaveStyleRule(
      'background-color',
      'var(--theme-ui-colors-base-1)',
      {
        target: ':focus',
      },
    )
    expect(json).toHaveStyleRule('outline', '2px solid', {
      target: ':focus',
    })
    expect(json).toHaveStyleRule(
      'outline-color',
      'var(--theme-ui-colors-base-3)',
      {
        target: ':focus',
      },
    )
  })
  test('renders secondary variant', () => {
    const json = renderJSON(<Button variant="secondary">Text</Button>)
    expect(json).toHaveStyleRule(
      'background-color',
      'var(--theme-ui-colors-tints-dark-05)',
    )
    expect(json.children[0]).toHaveStyleRule(
      'color',
      'var(--theme-ui-colors-base-1)',
    )
    expect(json).not.toHaveStyleRule('outline', '2px solid')
  })
  test('secondary variant has hover state', () => {
    const json = renderJSON(<Button variant="secondary">Text</Button>)
    expect(json).toHaveStyleRule(
      'background-color',
      'var(--theme-ui-colors-tints-dark-10)',
      {
        target: ':hover',
      },
    )
    expect(json).not.toHaveStyleRule('outline', null, { target: ':hover' })
  })
  test('secondary variant has focus state', () => {
    const json = renderJSON(<Button variant="secondary">Text</Button>)
    expect(json).toHaveStyleRule(
      'background-color',
      'var(--theme-ui-colors-tints-dark-05)',
      {
        target: ':focus',
      },
    )
    expect(json).toHaveStyleRule('outline', '2px solid', {
      target: ':focus',
    })
    expect(json).toHaveStyleRule(
      'outline-color',
      'var(--theme-ui-colors-base-3)',
      {
        target: ':focus',
      },
    )
  })
  test('renders tertiary variant', () => {
    const json = renderJSON(<Button variant="tertiary">Text</Button>)
    expect(json).toHaveStyleRule('background-color', 'transparent')
    expect(json.children[0]).toHaveStyleRule(
      'color',
      'var(--theme-ui-colors-base-1)',
    )
    expect(json).toHaveStyleRule('outline', '1px solid')
    expect(json).toHaveStyleRule(
      'outline-color',
      'var(--theme-ui-colors-base-3)',
    )
  })
  test('tertiary variant has hover state', () => {
    const json = renderJSON(<Button variant="tertiary">Text</Button>)
    expect(json).toHaveStyleRule(
      'outline-color',
      'var(--theme-ui-colors-base-1)',
      {
        target: ':hover',
      },
    )
  })
  test('tertiary variant has focus state', () => {
    const json = renderJSON(<Button variant="tertiary">Text</Button>)
    expect(json).toHaveStyleRule('outline', '2px solid', {
      target: ':focus',
    })
    expect(json).toHaveStyleRule(
      'outline-color',
      'var(--theme-ui-colors-base-3)',
      {
        target: ':focus',
      },
    )
  })
  test('renders text link', () => {
    const json = renderJSON(<Button variant={'text-link'}>Text</Button>)
    expect(json).toMatchSnapshot()
  })
  test('renders text link dark', () => {
    const json = renderJSON(<Button variant={'text-link-dark'}>Text</Button>)
    expect(json).toMatchSnapshot()
  })
  test('supports left icon', () => {
    const json = renderJSON(<Button iconLeft="chevron_left">Text</Button>)
    expect(json).toMatchSnapshot()
  })
  test('supports right icon', () => {
    const json = renderJSON(<Button iconRight="chevron_right">Text</Button>)
    expect(json).toMatchSnapshot()
  })
  test('supports both icons', () => {
    const json = renderJSON(
      <Button iconLeft="chevron_left" iconRight="chevron_right">
        Text
      </Button>,
    )
    expect(json).toMatchSnapshot()
  })
  test('Render with link', () => {
    const json = renderJSON(<Button href={'#'}>Text</Button>)
    expect(json).toMatchSnapshot()
  })
  test('has correct styles for mobile', () => {
    const json = renderJSON(<Button>Text</Button>)
    expect(json).toMatchSnapshot()
    expect(json).toHaveStyleRule('width', 'auto', {
      media: '(min-width:768px)',
    })
    expect(json).toHaveStyleRule('width', '100%')
  })
})

describe('Buttons (dark)', () => {
  test('primary dark variant', () => {
    const json = renderJSON(<Button variant="primary-dark">Text</Button>)
    expect(json).toHaveStyleRule(
      'background-color',
      'var(--theme-ui-colors-base-5)',
    )
    expect(json.children[0]).toHaveStyleRule(
      'color',
      'var(--theme-ui-colors-base-1)',
    )
    expect(json).not.toHaveStyleRule('outline', null)
  })
  test('primary dark variant has hover state', () => {
    const json = renderJSON(<Button variant="primary-dark">Text</Button>)
    expect(json).toHaveStyleRule(
      'background-color',
      'var(--theme-ui-colors-base-4)',
      {
        target: ':hover',
      },
    )
    expect(json).not.toHaveStyleRule('outline', null, { target: ':hover' })
  })
  test('primary dark variant has focus state', () => {
    const json = renderJSON(<Button variant="primary-dark">Text</Button>)
    expect(json).toHaveStyleRule(
      'background-color',
      'var(--theme-ui-colors-base-5)',
      {
        target: ':focus',
      },
    )
    expect(json).toHaveStyleRule('outline', '2px solid', {
      target: ':focus',
    })
    expect(json).toHaveStyleRule(
      'outline-color',
      'var(--theme-ui-colors-base-2)',
      {
        target: ':focus',
      },
    )
  })
  test('renders secondary dark variant', () => {
    const json = renderJSON(<Button variant="secondary-dark">Text</Button>)
    expect(json).toHaveStyleRule(
      'background-color',
      'var(--theme-ui-colors-tints-light-10)',
    )
    expect(json).toHaveStyleRule('color', 'var(--theme-ui-colors-base-5)', {
      target: '.label-button',
    })
    expect(json).not.toHaveStyleRule('outline', '2px solid')
  })
  test('secondary dark variant has hover state', () => {
    const json = renderJSON(<Button variant="secondary-dark">Text</Button>)
    expect(json).toHaveStyleRule(
      'background-color',
      'var(--theme-ui-colors-tints-light-25)',
      {
        target: ':hover',
      },
    )
    expect(json).not.toHaveStyleRule('outline', null, { target: ':hover' })
  })
  test('secondary dark variant has focus state', () => {
    const json = renderJSON(<Button variant="secondary-dark">Text</Button>)
    expect(json).toHaveStyleRule(
      'background-color',
      'var(--theme-ui-colors-tints-light-10)',
      {
        target: ':focus',
      },
    )
    expect(json).toHaveStyleRule('outline', '2px solid', {
      target: ':focus',
    })
    expect(json).toHaveStyleRule(
      'outline-color',
      'var(--theme-ui-colors-base-5)',
      {
        target: ':focus',
      },
    )
  })
  test('renders tertiary dark variant', () => {
    const json = renderJSON(<Button variant="tertiary-dark">Text</Button>)
    expect(json).toHaveStyleRule('background-color', 'transparent')
    expect(json).toHaveStyleRule('color', 'var(--theme-ui-colors-base-5)', {
      target: '.label-button',
    })
    expect(json).toHaveStyleRule('outline', '1px solid')
    expect(json).toHaveStyleRule(
      'outline-color',
      'var(--theme-ui-colors-tints-light-50)',
    )
  })
  test('tertiary dark variant has hover state', () => {
    const json = renderJSON(<Button variant="tertiary-dark">Text</Button>)
    expect(json).toHaveStyleRule(
      'outline-color',
      'var(--theme-ui-colors-base-5)',
      {
        target: ':hover',
      },
    )
  })
  test('tertiary dark variant has focus state', () => {
    const json = renderJSON(<Button variant="tertiary-dark">Text</Button>)
    expect(json).toHaveStyleRule('outline', '2px solid', {
      target: ':focus',
    })
    expect(json).toHaveStyleRule(
      'outline-color',
      'var(--theme-ui-colors-base-5)',
      {
        target: ':focus',
      },
    )
  })
})

describe('Buttons (pre-defined)', () => {
  test('SimpleLink has chevron_right as iconRight', () => {
    const json = renderJSON(<SimpleLinkButton>Text</SimpleLinkButton>)
    expect(json.children[1].children[0].props.src).toBe(
      '/assets/icons/icon-chevron_right-light.svg',
    )
  })
  test('SimpleLink variants work as expected', () => {
    const json = renderJSON(
      <SimpleLinkButton variant="secondary">Text</SimpleLinkButton>,
    )
    expect(json).toHaveStyleRule(
      'background-color',
      'var(--theme-ui-colors-tints-dark-05)',
    )
    expect(json.children[0]).toHaveStyleRule(
      'color',
      'var(--theme-ui-colors-base-1)',
    )
  })
  test('SimpleLinkButton href work as expected', () => {
    const json = renderJSON(
      <SimpleLinkButton href={'#'}>Text</SimpleLinkButton>,
    )
    expect(json).toMatchSnapshot()
  })
  test('Download has download as iconLeft', () => {
    const json = renderJSON(<DownloadButton>Text</DownloadButton>)
    expect(json.children[0].children[0].props.src).toBe(
      '/assets/icons/icon-arrow_in_down-light.svg',
    )
  })
  test('Download variants work as expected', () => {
    const json = renderJSON(
      <DownloadButton variant="secondary">Text</DownloadButton>,
    )
    expect(json).toHaveStyleRule(
      'background-color',
      'var(--theme-ui-colors-tints-dark-05)',
    )
    expect(json.children[1]).toHaveStyleRule(
      'color',
      'var(--theme-ui-colors-base-1)',
    )
  })
  test('DownloadButton href work as expected', () => {
    const json = renderJSON(<DownloadButton href={'#'}>Text</DownloadButton>)
    expect(json).toMatchSnapshot()
  })
  test('Back has chevron_left as iconLeft', () => {
    const json = renderJSON(<BackButton>Text</BackButton>)
    expect(json.children[0].children[0].props.src).toBe(
      '/assets/icons/icon-chevron_left-light.svg',
    )
  })
  test('Back variants work as expected', () => {
    const json = renderJSON(<BackButton variant="secondary">Text</BackButton>)
    expect(json).toHaveStyleRule(
      'background-color',
      'var(--theme-ui-colors-tints-dark-05)',
    )
    expect(json.children[1]).toHaveStyleRule(
      'color',
      'var(--theme-ui-colors-base-1)',
    )
  })
  test('BackButton href work as expected', () => {
    const json = renderJSON(<BackButton href={'#'}>Text</BackButton>)
    expect(json).toMatchSnapshot()
  })
  test('Play has play as iconLeft', () => {
    const json = renderJSON(<PlayButton>Text</PlayButton>)
    expect(json.children[0].children[0].props.src).toBe(
      '/assets/icons/icon-play-light.svg',
    )
  })
  test('Play variants work as expected', () => {
    const json = renderJSON(<PlayButton variant="secondary">Text</PlayButton>)
    expect(json).toHaveStyleRule(
      'background-color',
      'var(--theme-ui-colors-tints-dark-05)',
    )
    expect(json.children[1]).toHaveStyleRule(
      'color',
      'var(--theme-ui-colors-base-1)',
    )
  })
  test('Next has chevron_right as iconRight', () => {
    const json = renderJSON(<NextButton>Text</NextButton>)
    expect(json.children[1].children[0].props.src).toBe(
      '/assets/icons/icon-chevron_right-light.svg',
    )
  })
  test('Next variants work as expected', () => {
    const json = renderJSON(<NextButton variant="secondary">Text</NextButton>)
    expect(json).toHaveStyleRule(
      'background-color',
      'var(--theme-ui-colors-tints-dark-05)',
    )
    expect(json.children[0]).toHaveStyleRule(
      'color',
      'var(--theme-ui-colors-base-1)',
    )
  })
  test('NextButton href work as expected', () => {
    const json = renderJSON(<NextButton href={'#'}>Text</NextButton>)
    expect(json).toMatchSnapshot()
  })
  test('LoadMore has add as iconRight', () => {
    const json = renderJSON(<LoadMoreButton>Text</LoadMoreButton>)
    expect(json.children[1].children[0].props.src).toBe(
      '/assets/icons/icon-add-light.svg',
    )
  })
  test('LoadMoreButton href work as expected', () => {
    const json = renderJSON(<LoadMoreButton href={'#'}>Text</LoadMoreButton>)
    expect(json).toMatchSnapshot()
  })
  test('Load more variants work as expected', () => {
    const json = renderJSON(
      <LoadMoreButton variant="secondary">Text</LoadMoreButton>,
    )
    expect(json).toHaveStyleRule(
      'background-color',
      'var(--theme-ui-colors-tints-dark-05)',
    )
    expect(json.children[0]).toHaveStyleRule(
      'color',
      'var(--theme-ui-colors-base-1)',
    )
  })
  test('Close has close as iconRight', () => {
    const json = renderJSON(<CloseButton>Text</CloseButton>)
    expect(json.children[1].children[0].props.src).toBe(
      '/assets/icons/icon-close-light.svg',
    )
  })
  test('Close variants work as expected', () => {
    const json = renderJSON(<CloseButton variant="secondary">Text</CloseButton>)
    expect(json).toHaveStyleRule(
      'background-color',
      'var(--theme-ui-colors-tints-dark-05)',
    )
    expect(json.children[0]).toHaveStyleRule(
      'color',
      'var(--theme-ui-colors-base-1)',
    )
  })
  test('Search has search as iconRight', () => {
    const json = renderJSON(<SearchButton>Text</SearchButton>)
    expect(json.children[1].children[0].props.src).toBe(
      '/assets/icons/icon-search-light.svg',
    )
  })
  test('Search variants work as expected', () => {
    const json = renderJSON(
      <SearchButton variant="secondary">Text</SearchButton>,
    )
    expect(json).toHaveStyleRule(
      'background-color',
      'var(--theme-ui-colors-tints-dark-05)',
    )
    expect(json.children[0]).toHaveStyleRule(
      'color',
      'var(--theme-ui-colors-base-1)',
    )
  })
  test('SearchButton href work as expected', () => {
    const json = renderJSON(<SearchButton href={'#'}>Text</SearchButton>)
    expect(json).toMatchSnapshot()
  })
  test('CopyLink has link as iconRight', () => {
    const json = renderJSON(<CopyLinkButton>Text</CopyLinkButton>)
    expect(json.children[1].children[0].props.src).toBe(
      '/assets/icons/icon-link-light.svg',
    )
  })
  test('CopyLink variants work as expected', () => {
    const json = renderJSON(
      <CopyLinkButton variant="secondary">Text</CopyLinkButton>,
    )
    expect(json).toHaveStyleRule(
      'background-color',
      'var(--theme-ui-colors-tints-dark-05)',
    )
    expect(json.children[0]).toHaveStyleRule(
      'color',
      'var(--theme-ui-colors-base-1)',
    )
  })
  test('Pause has pause as iconRight', () => {
    const json = renderJSON(<PauseButton>Text</PauseButton>)
    expect(json.children[1].children[0].props.src).toBe(
      '/assets/icons/icon-pause-light.svg',
    )
  })
  test('Pause variants work as expected', () => {
    const json = renderJSON(<PauseButton variant="secondary">Text</PauseButton>)
    expect(json).toHaveStyleRule(
      'background-color',
      'var(--theme-ui-colors-tints-dark-05)',
    )
    expect(json.children[0]).toHaveStyleRule(
      'color',
      'var(--theme-ui-colors-base-1)',
    )
  })
  test('Submit variants work as expected', () => {
    const json = renderJSON(
      <SubmitButton variant="secondary">Text</SubmitButton>,
    )
    expect(json).toHaveStyleRule(
      'background-color',
      'var(--theme-ui-colors-tints-dark-05)',
    )
    expect(json.children[0]).toHaveStyleRule(
      'color',
      'var(--theme-ui-colors-base-1)',
    )
  })
  test('Submit dark mode work as expected with default params', () => {
    const json = renderJSON(<SubmitButton>Text</SubmitButton>)
    expect(json).toMatchSnapshot()
  })

  test('TextLink dark mode work as expected', () => {
    const json = renderJSON(
      <TextLink mode={'dark'} href={'#'}>
        Text
      </TextLink>,
    )
    expect(json).toMatchSnapshot()
  })
  test('TextLink work as expected', () => {
    const json = renderJSON(<TextLink href={'#'}>Text</TextLink>)
    expect(json).toMatchSnapshot()
  })
  test('TextLink without href work as expected', () => {
    const json = renderJSON(<TextLink mode={'light'}>Text</TextLink>)
    expect(json).toMatchSnapshot()
  })
  test('ExternalLink has arrow up right as iconRight', () => {
    const json = renderJSON(<ExternalLinkButton>Text</ExternalLinkButton>)
    expect(json.children[1].children[0].props.src).toBe(
      '/assets/icons/icon-arrow_up_right-light.svg',
    )
  })
  test('ExternalLinkButton href work as expected', () => {
    const json = renderJSON(
      <ExternalLinkButton href={'#'}>Text</ExternalLinkButton>,
    )
    expect(json).toMatchSnapshot()
  })
  test('ExternalLink variants work as expected', () => {
    const json = renderJSON(
      <ExternalLinkButton variant="secondary">Text</ExternalLinkButton>,
    )
    expect(json).toHaveStyleRule(
      'background-color',
      'var(--theme-ui-colors-tints-dark-05)',
    )
    expect(json.children[0]).toHaveStyleRule(
      'color',
      'var(--theme-ui-colors-base-1)',
    )
  })
})
