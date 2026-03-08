import {
  BodyL,
  BodyLBold,
  BodyM,
  BodyMBold,
  BodyS,
  BodySBold,
  BodyXs,
  BodyXsBold,
  DisplayL,
  DisplayM,
  DisplayS,
  HeadlineL,
  HeadlineM,
  HeadlineS,
  DynamicDisplay,
  DynamicHeadline,
  Label,
  ButtonLabel,
  ButtonLabelUnderline,
  QuoteL,
  QuoteM,
  DynamicQuote,
  StatL,
  StatM,
  SectionTitle,
} from '@idx/design-system/base/atoms/typography/typography'
import { renderJSON } from 'test-utils'
import { render, screen } from '@testing-library/react'

describe('Typography', () => {
  describe('DisplayL', () => {
    test('renders', () => {
      const json = renderJSON(<DisplayL>Test</DisplayL>)
      expect(json).toMatchSnapshot()
    })
    test('as renders different heading', () => {
      const json = renderJSON(<DisplayL as="h2">Test</DisplayL>)
      expect(json).toMatchSnapshot()
    })
    test("doesn't render if null", () => {
      const json = renderJSON(<DisplayL>{null}</DisplayL>)
      expect(json).toBeNull()
    })
    test('accepts an ID value', () => {
      const json = renderJSON(<DisplayL id="test-123">Test</DisplayL>)
      expect(json.props.id).toBe('test-123')
    })
    test('renders classname', () => {
      const json = renderJSON(<DisplayL className="test">Test</DisplayL>)
      expect(json.props.className).toContain('test')
      // expect(json).toMatchSnapshot()
    })
    test('styles passes through as expected', () => {
      const json = renderJSON(
        <DisplayL styles={{ bg: 'primary.1' }}>Test</DisplayL>,
      )
      expect(json).toHaveStyleRule(
        'background-color',
        'var(--theme-ui-colors-primary-1)',
      )
    })
    test('color passes through as expected', () => {
      const json = renderJSON(
        <DisplayL styles={{ color: 'primary.1' }} color="primary.2">
          Test
        </DisplayL>,
      )
      expect(json).toHaveStyleRule('color', 'var(--theme-ui-colors-primary-2)')
    })
  })
  describe('DisplayM', () => {
    test('renders', () => {
      const json = renderJSON(<DisplayM>Test</DisplayM>)
      expect(json).toMatchSnapshot()
    })
    test('as renders different heading', () => {
      const json = renderJSON(<DisplayM as="h3">Test</DisplayM>)
      expect(json).toMatchSnapshot()
    })
    test("doesn't render if null", () => {
      const json = renderJSON(<DisplayM>{null}</DisplayM>)
      expect(json).toBeNull()
    })
    test('accepts an ID value', () => {
      const json = renderJSON(<DisplayM id="test-123">Test</DisplayM>)
      expect(json.props.id).toBe('test-123')
    })
    test('renders classname', () => {
      const json = renderJSON(<DisplayM className="test">Test</DisplayM>)
      expect(json).toMatchSnapshot()
    })
    test('styles passes through as expected', () => {
      const json = renderJSON(
        <DisplayM styles={{ bg: 'primary.1' }}>Test</DisplayM>,
      )
      expect(json).toHaveStyleRule(
        'background-color',
        'var(--theme-ui-colors-primary-1)',
      )
    })
    test('color passes through as expected', () => {
      const json = renderJSON(
        <DisplayM styles={{ color: 'primary.1' }} color="primary.2">
          Test
        </DisplayM>,
      )
      expect(json).toHaveStyleRule('color', 'var(--theme-ui-colors-primary-2)')
    })
  })
  describe('DisplayS', () => {
    test('renders', () => {
      const json = renderJSON(<DisplayS>Test</DisplayS>)
      expect(json).toMatchSnapshot()
    })
    test('as renders different heading', () => {
      const json = renderJSON(<DisplayS as="h4">Test</DisplayS>)
      expect(json).toMatchSnapshot()
    })
    test("doesn't render if null", () => {
      const json = renderJSON(<DisplayS>{null}</DisplayS>)
      expect(json).toBeNull()
    })
    test('accepts an ID value', () => {
      const json = renderJSON(<DisplayS id="test-123">Test</DisplayS>)
      expect(json.props.id).toBe('test-123')
    })
    test('renders classname', () => {
      const json = renderJSON(<DisplayS className="test">Test</DisplayS>)
      expect(json).toMatchSnapshot()
    })
    test('styles passes through as expected', () => {
      const json = renderJSON(
        <DisplayS styles={{ bg: 'primary.1' }}>Test</DisplayS>,
      )
      expect(json).toHaveStyleRule(
        'background-color',
        'var(--theme-ui-colors-primary-1)',
      )
    })
    test('color passes through as expected', () => {
      const json = renderJSON(
        <DisplayS styles={{ color: 'primary.1' }} color="primary.2">
          Test
        </DisplayS>,
      )
      expect(json).toHaveStyleRule('color', 'var(--theme-ui-colors-primary-2)')
    })
  })
  describe('HeadlineL', () => {
    test('renders', () => {
      const json = renderJSON(<HeadlineL>Test</HeadlineL>)
      expect(json).toMatchSnapshot()
    })
    test('as renders different heading', () => {
      const json = renderJSON(<HeadlineL as="h5">Test</HeadlineL>)
      expect(json).toMatchSnapshot()
    })
    test("doesn't render if null", () => {
      const json = renderJSON(<HeadlineL>{null}</HeadlineL>)
      expect(json).toBeNull()
    })
    test('accepts an ID value', () => {
      const json = renderJSON(<HeadlineL id="test-123">Test</HeadlineL>)
      expect(json.props.id).toBe('test-123')
    })
    test('renders classname', () => {
      const json = renderJSON(<HeadlineL className="test">Test</HeadlineL>)
      expect(json).toMatchSnapshot()
    })
    test('styles passes through as expected', () => {
      const json = renderJSON(
        <HeadlineL styles={{ bg: 'primary.1' }}>Test</HeadlineL>,
      )
      expect(json).toHaveStyleRule(
        'background-color',
        'var(--theme-ui-colors-primary-1)',
      )
    })
    test('color passes through as expected', () => {
      const json = renderJSON(
        <HeadlineL styles={{ color: 'primary.1' }} color="primary.2">
          Test
        </HeadlineL>,
      )
      expect(json).toHaveStyleRule('color', 'var(--theme-ui-colors-primary-2)')
    })
  })
  describe('HeadlineM', () => {
    test('renders', () => {
      const json = renderJSON(<HeadlineM>Test</HeadlineM>)
      expect(json).toMatchSnapshot()
    })
    test('as renders different heading', () => {
      const json = renderJSON(<HeadlineM as="h6">Test</HeadlineM>)
      expect(json).toMatchSnapshot()
    })
    test("doesn't render if null", () => {
      const json = renderJSON(<HeadlineM>{null}</HeadlineM>)
      expect(json).toBeNull()
    })
    test('accepts an ID value', () => {
      const json = renderJSON(<HeadlineM id="test-123">Test</HeadlineM>)
      expect(json.props.id).toBe('test-123')
    })
    test('renders classname', () => {
      const json = renderJSON(<HeadlineM className="test">Test</HeadlineM>)
      expect(json).toMatchSnapshot()
    })
    test('styles passes through as expected', () => {
      const json = renderJSON(
        <HeadlineM styles={{ bg: 'primary.1' }}>Test</HeadlineM>,
      )
      expect(json).toHaveStyleRule(
        'background-color',
        'var(--theme-ui-colors-primary-1)',
      )
    })
    test('color passes through as expected', () => {
      const json = renderJSON(
        <HeadlineM styles={{ color: 'primary.1' }} color="primary.2">
          Test
        </HeadlineM>,
      )
      expect(json).toHaveStyleRule('color', 'var(--theme-ui-colors-primary-2)')
    })
  })

  describe('HeadlineS', () => {
    test('renders', () => {
      const json = renderJSON(<HeadlineS>Test</HeadlineS>)
      expect(json).toMatchSnapshot()
    })
    test('as renders different heading', () => {
      const json = renderJSON(<HeadlineS as="h1">Test</HeadlineS>)
      expect(json).toMatchSnapshot()
    })
    test("doesn't render if null", () => {
      const json = renderJSON(<HeadlineS>{null}</HeadlineS>)
      expect(json).toBeNull()
    })
    test('accepts an ID value', () => {
      const json = renderJSON(<HeadlineS id="test-123">Test</HeadlineS>)
      expect(json.props.id).toBe('test-123')
    })
    test('renders classname', () => {
      const json = renderJSON(<HeadlineS className="test">Test</HeadlineS>)
      expect(json).toMatchSnapshot()
    })
    test('styles passes through as expected', () => {
      const json = renderJSON(
        <HeadlineS styles={{ bg: 'primary.1' }}>Test</HeadlineS>,
      )
      expect(json).toHaveStyleRule(
        'background-color',
        'var(--theme-ui-colors-primary-1)',
      )
    })
    test('color passes through as expected', () => {
      const json = renderJSON(
        <HeadlineS styles={{ color: 'primary.1' }} color="primary.2">
          Test
        </HeadlineS>,
      )
      expect(json).toHaveStyleRule('color', 'var(--theme-ui-colors-primary-2)')
    })
  })

  describe('SectionTitle', () => {
    test('renders', () => {
      const json = renderJSON(<SectionTitle>Test</SectionTitle>)
      expect(json).toMatchSnapshot()
    })
    test("doesn't render if null", () => {
      const json = renderJSON(<SectionTitle>{null}</SectionTitle>)
      expect(json).toBeNull()
    })
    test('accepts an ID value', () => {
      const json = renderJSON(<SectionTitle id="test-123">Test</SectionTitle>)
      expect(json.props.id).toBe('test-123')
    })
    test('renders classname', () => {
      const json = renderJSON(
        <SectionTitle className="test">Test</SectionTitle>,
      )
      expect(json).toMatchSnapshot()
    })
    test('styles passes through as expected', () => {
      const json = renderJSON(
        <SectionTitle styles={{ bg: 'primary.1' }}>Test</SectionTitle>,
      )
      expect(json).toHaveStyleRule(
        'background-color',
        'var(--theme-ui-colors-primary-1)',
      )
    })
    test('color passes through as expected', () => {
      const json = renderJSON(
        <SectionTitle styles={{ color: 'primary.1' }} color="primary.2">
          Test
        </SectionTitle>,
      )
      expect(json).toHaveStyleRule('color', 'var(--theme-ui-colors-primary-2)')
    })
  })

  describe('DynamicDisplay', () => {
    test('renders', () => {
      const json = renderJSON(<DynamicDisplay>Test</DynamicDisplay>)
      expect(json).toMatchSnapshot()
    })
    test("doesn't render if null", () => {
      const json = renderJSON(<DynamicDisplay>{null}</DynamicDisplay>)
      expect(json).toBeNull()
    })
    test('accepts an ID value', () => {
      const json = renderJSON(
        <DynamicDisplay id="test-123">Test</DynamicDisplay>,
      )
      expect(json.props.id).toBe('test-123')
    })
    test('renders classname', () => {
      const json = renderJSON(
        <DynamicDisplay className="test">Test</DynamicDisplay>,
      )
      expect(json).toMatchSnapshot()
    })
    test('styles passes through as expected', () => {
      const json = renderJSON(
        <DynamicDisplay styles={{ bg: 'primary.1' }}>Test</DynamicDisplay>,
      )
      expect(json).toHaveStyleRule(
        'background-color',
        'var(--theme-ui-colors-primary-1)',
      )
    })
    test('renders correct headings', () => {
      const json = renderJSON(<DynamicDisplay>Test</DynamicDisplay>)
      expect(json.type).toBe('h2')

      const jsonh2 = renderJSON(
        <DynamicDisplay heading="h2">Test</DynamicDisplay>,
      )
      expect(jsonh2.type).toBe('h2')
      const jsonh3 = renderJSON(
        <DynamicDisplay heading="h3">Test</DynamicDisplay>,
      )
      expect(jsonh3.type).toBe('h3')
      const jsonh4 = renderJSON(
        <DynamicDisplay heading="h4">Test</DynamicDisplay>,
      )
      expect(jsonh4.type).toBe('h4')
      const jsonh5 = renderJSON(
        <DynamicDisplay heading="h5">Test</DynamicDisplay>,
      )
      expect(jsonh5.type).toBe('h5')
      const jsonh6 = renderJSON(
        <DynamicDisplay heading="h6">Test</DynamicDisplay>,
      )
      expect(jsonh6.type).toBe('h6')
    })
    test('color passes through as expected', () => {
      const json = renderJSON(
        <DynamicDisplay styles={{ color: 'primary.1' }} color="primary.2">
          Test
        </DynamicDisplay>,
      )
      expect(json).toHaveStyleRule('color', 'var(--theme-ui-colors-primary-2)')
    })
  })

  describe('DynamicHeadline', () => {
    test('renders', () => {
      const json = renderJSON(<DynamicHeadline>Test</DynamicHeadline>)
      expect(json).toMatchSnapshot()
    })
    test("doesn't render if null", () => {
      const json = renderJSON(<DynamicHeadline>{null}</DynamicHeadline>)
      expect(json).toBeNull()
    })
    test('accepts an ID value', () => {
      const json = renderJSON(
        <DynamicHeadline id="test-123">Test</DynamicHeadline>,
      )
      expect(json.props.id).toBe('test-123')
    })
    test('renders classname', () => {
      const json = renderJSON(
        <DynamicHeadline className="test">Test</DynamicHeadline>,
      )
      expect(json).toMatchSnapshot()
    })
    test('styles passes through as expected', () => {
      const json = renderJSON(
        <DynamicHeadline styles={{ bg: 'primary.1' }}>Test</DynamicHeadline>,
      )
      expect(json).toHaveStyleRule(
        'background-color',
        'var(--theme-ui-colors-primary-1)',
      )
    })
    test('renders correct headings', () => {
      const json = renderJSON(<DynamicHeadline>Test</DynamicHeadline>)
      expect(json.type).toBe('h5')

      const jsonh2 = renderJSON(
        <DynamicHeadline heading="h2">Test</DynamicHeadline>,
      )
      expect(jsonh2.type).toBe('h2')
      const jsonh3 = renderJSON(
        <DynamicHeadline heading="h3">Test</DynamicHeadline>,
      )
      expect(jsonh3.type).toBe('h3')
      const jsonh4 = renderJSON(
        <DynamicHeadline heading="h4">Test</DynamicHeadline>,
      )
      expect(jsonh4.type).toBe('h4')
      const jsonh5 = renderJSON(
        <DynamicHeadline heading="h5">Test</DynamicHeadline>,
      )
      expect(jsonh5.type).toBe('h5')
      const jsonh6 = renderJSON(
        <DynamicHeadline heading="h6">Test</DynamicHeadline>,
      )
      expect(jsonh6.type).toBe('h6')
    })
    test('color passes through as expected', () => {
      const json = renderJSON(
        <DynamicHeadline styles={{ color: 'primary.1' }} color="primary.2">
          Test
        </DynamicHeadline>,
      )
      expect(json).toHaveStyleRule('color', 'var(--theme-ui-colors-primary-2)')
    })
  })

  describe('BodyL', () => {
    test('renders', () => {
      const json = renderJSON(<BodyL>Test</BodyL>)
      expect(json).toMatchSnapshot()
    })
    test("doesn't render if null", () => {
      const json = renderJSON(<BodyL>{null}</BodyL>)
      expect(json).toBeNull()
    })
    test('accepts an ID value', () => {
      const json = renderJSON(<BodyL id="test-123">Test</BodyL>)
      expect(json.props.id).toBe('test-123')
    })
    test('renders classname', () => {
      const json = renderJSON(<BodyL className="test">Test</BodyL>)
      expect(json).toMatchSnapshot()
    })
    test('styles passes through as expected', () => {
      const json = renderJSON(<BodyL styles={{ bg: 'primary.1' }}>Test</BodyL>)
      expect(json).toHaveStyleRule(
        'background-color',
        'var(--theme-ui-colors-primary-1)',
      )
    })
    test('color passes through as expected', () => {
      const json = renderJSON(
        <BodyL styles={{ color: 'primary.1' }} color="primary.2">
          Test
        </BodyL>,
      )
      expect(json).toHaveStyleRule('color', 'var(--theme-ui-colors-primary-2)')
    })
  })
  describe('BodyLBold', () => {
    test('renders', () => {
      const json = renderJSON(<BodyLBold>Test</BodyLBold>)
      expect(json).toMatchSnapshot()
    })
    test("doesn't render if null", () => {
      const json = renderJSON(<BodyLBold>{null}</BodyLBold>)
      expect(json).toBeNull()
    })
    test('accepts an ID value', () => {
      const json = renderJSON(<BodyLBold id="test-123">Test</BodyLBold>)
      expect(json.props.id).toBe('test-123')
    })
    test('renders classname', () => {
      const json = renderJSON(<BodyLBold className="test">Test</BodyLBold>)
      expect(json).toMatchSnapshot()
    })
    test('styles passes through as expected', () => {
      const json = renderJSON(
        <BodyLBold styles={{ bg: 'primary.1' }}>Test</BodyLBold>,
      )
      expect(json).toHaveStyleRule(
        'background-color',
        'var(--theme-ui-colors-primary-1)',
      )
    })
    test('color passes through as expected', () => {
      const json = renderJSON(
        <BodyLBold styles={{ color: 'primary.1' }} color="primary.2">
          Test
        </BodyLBold>,
      )
      expect(json).toHaveStyleRule('color', 'var(--theme-ui-colors-primary-2)')
    })
  })
  describe('BodyM', () => {
    test('renders', () => {
      const json = renderJSON(<BodyM>Test</BodyM>)
      expect(json).toMatchSnapshot()
    })
    test("doesn't render if null", () => {
      const json = renderJSON(<BodyM>{null}</BodyM>)
      expect(json).toBeNull()
    })
    test('accepts an ID value', () => {
      const json = renderJSON(<BodyM id="test-123">Test</BodyM>)
      expect(json.props.id).toBe('test-123')
    })
    test('renders classname', () => {
      const json = renderJSON(<BodyM className="test">Test</BodyM>)
      expect(json).toMatchSnapshot()
    })
    test('styles passes through as expected', () => {
      const json = renderJSON(<BodyM styles={{ bg: 'primary.1' }}>Test</BodyM>)
      expect(json).toHaveStyleRule(
        'background-color',
        'var(--theme-ui-colors-primary-1)',
      )
    })
    test('color passes through as expected', () => {
      const json = renderJSON(
        <BodyM styles={{ color: 'primary.1' }} color="primary.2">
          Test
        </BodyM>,
      )
      expect(json).toHaveStyleRule('color', 'var(--theme-ui-colors-primary-2)')
    })
  })
  describe('BodyMBold', () => {
    test('renders', () => {
      const json = renderJSON(<BodyMBold>Test</BodyMBold>)
      expect(json).toMatchSnapshot()
    })
    test("doesn't render if null", () => {
      const json = renderJSON(<BodyMBold>{null}</BodyMBold>)
      expect(json).toBeNull()
    })
    test('accepts an ID value', () => {
      const json = renderJSON(<BodyMBold id="test-123">Test</BodyMBold>)
      expect(json.props.id).toBe('test-123')
    })
    test('renders classname', () => {
      const json = renderJSON(<BodyMBold className="test">Test</BodyMBold>)
      expect(json).toMatchSnapshot()
    })
    test('styles passes through as expected', () => {
      const json = renderJSON(
        <BodyMBold styles={{ bg: 'primary.1' }}>Test</BodyMBold>,
      )
      expect(json).toHaveStyleRule(
        'background-color',
        'var(--theme-ui-colors-primary-1)',
      )
    })
    test('color passes through as expected', () => {
      const json = renderJSON(
        <BodyMBold styles={{ color: 'primary.1' }} color="primary.2">
          Test
        </BodyMBold>,
      )
      expect(json).toHaveStyleRule('color', 'var(--theme-ui-colors-primary-2)')
    })
  })
  describe('BodyS', () => {
    test('renders', () => {
      const json = renderJSON(<BodyS>Test</BodyS>)
      expect(json).toMatchSnapshot()
    })
    test("doesn't render if null", () => {
      const json = renderJSON(<BodyS>{null}</BodyS>)
      expect(json).toBeNull()
    })
    test('accepts an ID value', () => {
      const json = renderJSON(<BodyS id="test-123">Test</BodyS>)
      expect(json.props.id).toBe('test-123')
    })
    test('renders classname', () => {
      const json = renderJSON(<BodyS className="test">Test</BodyS>)
      expect(json).toMatchSnapshot()
    })
    test('styles passes through as expected', () => {
      const json = renderJSON(<BodyS styles={{ bg: 'primary.1' }}>Test</BodyS>)
      expect(json).toHaveStyleRule(
        'background-color',
        'var(--theme-ui-colors-primary-1)',
      )
    })
    test('color passes through as expected', () => {
      const json = renderJSON(
        <BodyS styles={{ color: 'primary.1' }} color="primary.2">
          Test
        </BodyS>,
      )
      expect(json).toHaveStyleRule('color', 'var(--theme-ui-colors-primary-2)')
    })
  })
  describe('BodySBold', () => {
    test('renders', () => {
      const json = renderJSON(<BodySBold>Test</BodySBold>)
      expect(json).toMatchSnapshot()
    })
    test("doesn't render if null", () => {
      const json = renderJSON(<BodySBold>{null}</BodySBold>)
      expect(json).toBeNull()
    })
    test('accepts an ID value', () => {
      const json = renderJSON(<BodySBold id="test-123">Test</BodySBold>)
      expect(json.props.id).toBe('test-123')
    })
    test('renders classname', () => {
      const json = renderJSON(<BodySBold className="test">Test</BodySBold>)
      expect(json).toMatchSnapshot()
    })
    test('styles passes through as expected', () => {
      const json = renderJSON(
        <BodySBold styles={{ bg: 'primary.1' }}>Test</BodySBold>,
      )
      expect(json).toHaveStyleRule(
        'background-color',
        'var(--theme-ui-colors-primary-1)',
      )
    })
    test('color passes through as expected', () => {
      const json = renderJSON(
        <BodySBold styles={{ color: 'primary.1' }} color="primary.2">
          Test
        </BodySBold>,
      )
      expect(json).toHaveStyleRule('color', 'var(--theme-ui-colors-primary-2)')
    })
  })
  describe('BodyXs', () => {
    test('renders', () => {
      const json = renderJSON(<BodyXs>Test</BodyXs>)
      expect(json).toMatchSnapshot()
    })
    test("doesn't render if null", () => {
      const json = renderJSON(<BodyXs>{null}</BodyXs>)
      expect(json).toBeNull()
    })
    test('accepts an ID value', () => {
      const json = renderJSON(<BodyXs id="test-123">Test</BodyXs>)
      expect(json.props.id).toBe('test-123')
    })
    test('renders classname', () => {
      const json = renderJSON(<BodyXs className="test">Test</BodyXs>)
      expect(json).toMatchSnapshot()
    })
    test('styles passes through as expected', () => {
      const json = renderJSON(
        <BodyXs styles={{ bg: 'primary.1' }}>Test</BodyXs>,
      )
      expect(json).toHaveStyleRule(
        'background-color',
        'var(--theme-ui-colors-primary-1)',
      )
    })
    test('color passes through as expected', () => {
      const json = renderJSON(
        <BodyXs styles={{ color: 'primary.1' }} color="primary.2">
          Test
        </BodyXs>,
      )
      expect(json).toHaveStyleRule('color', 'var(--theme-ui-colors-primary-2)')
    })
  })
  describe('BodyXsBold', () => {
    test('renders', () => {
      const json = renderJSON(<BodyXsBold>Test</BodyXsBold>)
      expect(json).toMatchSnapshot()
    })
    test("doesn't render if null", () => {
      const json = renderJSON(<BodyXsBold>{null}</BodyXsBold>)
      expect(json).toBeNull()
    })
    test('accepts an ID value', () => {
      const json = renderJSON(<BodyXsBold id="test-123">Test</BodyXsBold>)
      expect(json.props.id).toBe('test-123')
    })
    test('renders classname', () => {
      const json = renderJSON(<BodyXsBold className="test">Test</BodyXsBold>)
      expect(json).toMatchSnapshot()
    })
    test('styles passes through as expected', () => {
      const json = renderJSON(
        <BodyXsBold styles={{ bg: 'primary.1' }}>Test</BodyXsBold>,
      )
      expect(json).toHaveStyleRule(
        'background-color',
        'var(--theme-ui-colors-primary-1)',
      )
    })
    test('color passes through as expected', () => {
      const json = renderJSON(
        <BodyXsBold styles={{ color: 'primary.1' }} color="primary.2">
          Test
        </BodyXsBold>,
      )
      expect(json).toHaveStyleRule('color', 'var(--theme-ui-colors-primary-2)')
    })
  })

  describe('Label', () => {
    test('renders', () => {
      const json = renderJSON(<Label>Test</Label>)
      expect(json).toMatchSnapshot()
    })
    test("doesn't render if null", () => {
      const json = renderJSON(<Label>{null}</Label>)
      expect(json).toBeNull()
    })
    test('accepts an ID value', () => {
      const json = renderJSON(<Label id="test-123">Test</Label>)
      expect(json.props.id).toBe('test-123')
    })
    test('renders classname', () => {
      const json = renderJSON(<Label className="test">Test</Label>)
      expect(json).toMatchSnapshot()
    })
    test('styles passes through as expected', () => {
      const json = renderJSON(<Label styles={{ bg: 'primary.1' }}>Test</Label>)
      expect(json).toHaveStyleRule(
        'background-color',
        'var(--theme-ui-colors-primary-1)',
      )
    })
    test('color passes through as expected', () => {
      const json = renderJSON(
        <Label styles={{ color: 'primary.1' }} color="primary.2">
          Test
        </Label>,
      )
      expect(json).toHaveStyleRule('color', 'var(--theme-ui-colors-primary-2)')
    })
  })

  describe('ButtonLabel', () => {
    test('renders', () => {
      const json = renderJSON(<ButtonLabel>Test</ButtonLabel>)
      expect(json).toMatchSnapshot()
    })
    test("doesn't render if null", () => {
      const json = renderJSON(<ButtonLabel>{null}</ButtonLabel>)
      expect(json).toBeNull()
    })
    test('accepts an ID value', () => {
      const json = renderJSON(<ButtonLabel id="test-123">Test</ButtonLabel>)
      expect(json.props.id).toBe('test-123')
    })
    test('renders classname', () => {
      const json = renderJSON(<ButtonLabel className="test">Test</ButtonLabel>)
      expect(json).toMatchSnapshot()
    })
    test('styles passes through as expected', () => {
      const json = renderJSON(
        <ButtonLabel styles={{ bg: 'primary.1' }}>Test</ButtonLabel>,
      )
      expect(json).toHaveStyleRule(
        'background-color',
        'var(--theme-ui-colors-primary-1)',
      )
    })
    test('color passes through as expected', () => {
      const json = renderJSON(
        <ButtonLabel styles={{ color: 'primary.1' }} color="primary.2">
          Test
        </ButtonLabel>,
      )
      expect(json).toHaveStyleRule('color', 'var(--theme-ui-colors-primary-2)')
    })
  })

  describe('ButtonLabelUnderline', () => {
    test('renders', () => {
      const json = renderJSON(<ButtonLabelUnderline>Test</ButtonLabelUnderline>)
      expect(json).toMatchSnapshot()
    })
    test("doesn't render if null", () => {
      const json = renderJSON(
        <ButtonLabelUnderline>{null}</ButtonLabelUnderline>,
      )
      expect(json).toBeNull()
    })
    test('accepts an ID value', () => {
      const json = renderJSON(
        <ButtonLabelUnderline id="test-123">Test</ButtonLabelUnderline>,
      )
      expect(json.props.id).toBe('test-123')
    })
    test('renders classname', () => {
      const json = renderJSON(
        <ButtonLabelUnderline className="test">Test</ButtonLabelUnderline>,
      )
      expect(json).toMatchSnapshot()
    })
    test('styles passes through as expected', () => {
      const json = renderJSON(
        <ButtonLabelUnderline styles={{ bg: 'primary.1' }}>
          Test
        </ButtonLabelUnderline>,
      )
      expect(json).toHaveStyleRule(
        'background-color',
        'var(--theme-ui-colors-primary-1)',
      )
    })
    test('color passes through as expected', () => {
      const json = renderJSON(
        <ButtonLabelUnderline styles={{ color: 'primary.1' }} color="primary.2">
          Test
        </ButtonLabelUnderline>,
      )
      expect(json).toHaveStyleRule('color', 'var(--theme-ui-colors-primary-2)')
    })
  })

  describe('QuoteL', () => {
    test('renders', () => {
      const json = renderJSON(<QuoteL>Test</QuoteL>)
      expect(json).toMatchSnapshot()
    })
    test("doesn't render if null", () => {
      const json = renderJSON(<QuoteL>{null}</QuoteL>)
      expect(json).toBeNull()
    })
    test('accepts an ID value', () => {
      const json = renderJSON(<QuoteL id="test-123">Test</QuoteL>)
      expect(json.props.id).toBe('test-123')
    })
    test('renders classname', () => {
      const json = renderJSON(<QuoteL className="test">Test</QuoteL>)
      expect(json).toMatchSnapshot()
    })
    test('styles passes through as expected', () => {
      const json = renderJSON(
        <QuoteL styles={{ bg: 'primary.1' }}>Test</QuoteL>,
      )
      expect(json).toHaveStyleRule(
        'background-color',
        'var(--theme-ui-colors-primary-1)',
      )
    })
    test('color passes through as expected', () => {
      const json = renderJSON(
        <QuoteL styles={{ color: 'primary.1' }} color="primary.2">
          Test
        </QuoteL>,
      )
      expect(json).toHaveStyleRule('color', 'var(--theme-ui-colors-primary-2)')
    })
  })
  describe('QuoteM', () => {
    test('renders', () => {
      const json = renderJSON(<QuoteM>Test</QuoteM>)
      expect(json).toMatchSnapshot()
    })
    test("doesn't render if null", () => {
      const json = renderJSON(<QuoteM>{null}</QuoteM>)
      expect(json).toBeNull()
    })
    test('accepts an ID value', () => {
      const json = renderJSON(<QuoteM id="test-123">Test</QuoteM>)
      expect(json.props.id).toBe('test-123')
    })
    test('renders classname', () => {
      const json = renderJSON(<QuoteM className="test">Test</QuoteM>)
      expect(json).toMatchSnapshot()
    })
    test('styles passes through as expected', () => {
      const json = renderJSON(
        <QuoteM styles={{ bg: 'primary.1' }}>Test</QuoteM>,
      )
      expect(json).toHaveStyleRule(
        'background-color',
        'var(--theme-ui-colors-primary-1)',
      )
    })
    test('color passes through as expected', () => {
      const json = renderJSON(
        <QuoteM styles={{ color: 'primary.1' }} color="primary.2">
          Test
        </QuoteM>,
      )
      expect(json).toHaveStyleRule('color', 'var(--theme-ui-colors-primary-2)')
    })
  })
  describe('DynamicQuote', () => {
    test('renders large variant', () => {
      const json = renderJSON(<DynamicQuote>Test</DynamicQuote>)
      expect(json).toMatchSnapshot()
    })
    test('renders medium variant', () => {
      const json = renderJSON(<DynamicQuote variant="m">Test</DynamicQuote>)
      expect(json).toMatchSnapshot()
    })
    test('renders custom styles with large variant', () => {
      const customStyles = { fontStyle: 'italic', fontSize: '18px' }
      const json = renderJSON(
        <DynamicQuote styles={customStyles}>Test</DynamicQuote>,
      )
      expect(json).toMatchSnapshot()
    })
    test("doesn't render large variant if null", () => {
      const json = renderJSON(<DynamicQuote variant="l">{null}</DynamicQuote>)
      expect(json).toBeNull()
    })
    test('renders large variant with custom ID', () => {
      const customId = 'test-456'
      const json = renderJSON(
        <DynamicQuote variant="l" id={customId}>
          Test
        </DynamicQuote>,
      )
      expect(json.props.id).toBe(customId)
    })
    test('renders large variant classname', () => {
      const json = renderJSON(
        <DynamicQuote className="test">Test</DynamicQuote>,
      )
      expect(json).toMatchSnapshot()
    })
    test("doesn't render medium variant if null", () => {
      const json = renderJSON(<DynamicQuote variant="m">{null}</DynamicQuote>)
      expect(json).toBeNull()
    })
    test('renders medium variant with custom ID', () => {
      const customId = 'test-789'
      const json = renderJSON(
        <DynamicQuote variant="m" id={customId}>
          Test
        </DynamicQuote>,
      )
      expect(json.props.id).toBe(customId)
    })
    test('renders large variant with custom content', () => {
      const customContent = 'Custom Quote Content'
      render(<DynamicQuote variant="l">{customContent}</DynamicQuote>)
      expect(screen.getByText(customContent)).toBeInTheDocument()
    })
    test('renders medium variant with custom content', () => {
      const customContent = 'Custom Quote Content'
      render(<DynamicQuote variant="m">{customContent}</DynamicQuote>)
      expect(screen.getByText(customContent)).toBeInTheDocument()
    })
    test('renders large variant with custom color', () => {
      const customColor = 'blue'
      const { container } = render(
        <DynamicQuote color={customColor}>Test</DynamicQuote>,
      )
      expect(container.firstChild).toHaveStyleRule('color', customColor)
    })
    test('renders medium variant with custom color', () => {
      const customColor = 'green'
      const { container } = render(
        <DynamicQuote variant="m" color={customColor}>
          Test
        </DynamicQuote>,
      )
      expect(container.firstChild).toHaveStyleRule('color', customColor)
    })
  })
  describe('StatL', () => {
    test('renders', () => {
      const json = renderJSON(<StatL>Test</StatL>)
      expect(json).toMatchSnapshot()
    })
    test("doesn't render if null", () => {
      const json = renderJSON(<StatL>{null}</StatL>)
      expect(json).toBeNull()
    })
    test('accepts an ID value', () => {
      const json = renderJSON(<StatL id="test-123">Test</StatL>)
      expect(json.props.id).toBe('test-123')
    })
    test('renders classname', () => {
      const json = renderJSON(<StatL className="test">Test</StatL>)
      expect(json).toMatchSnapshot()
    })
    test('styles passes through as expected', () => {
      const json = renderJSON(<StatL styles={{ bg: 'primary.1' }}>Test</StatL>)
      expect(json).toHaveStyleRule(
        'background-color',
        'var(--theme-ui-colors-primary-1)',
      )
    })
    test('color passes through as expected', () => {
      const json = renderJSON(
        <StatL styles={{ color: 'primary.1' }} color="primary.2">
          Test
        </StatL>,
      )
      expect(json).toHaveStyleRule('color', 'var(--theme-ui-colors-primary-2)')
    })
  })
  describe('StatM', () => {
    test('renders', () => {
      const json = renderJSON(<StatM>Test</StatM>)
      expect(json).toMatchSnapshot()
    })
    test("doesn't render if null", () => {
      const json = renderJSON(<StatM>{null}</StatM>)
      expect(json).toBeNull()
    })
    test('accepts an ID value', () => {
      const json = renderJSON(<StatM id="test-123">Test</StatM>)
      expect(json.props.id).toBe('test-123')
    })
    test('renders classname', () => {
      const json = renderJSON(<StatM className="test">Test</StatM>)
      expect(json).toMatchSnapshot()
    })
    test('styles passes through as expected', () => {
      const json = renderJSON(<StatM styles={{ bg: 'primary.1' }}>Test</StatM>)
      expect(json).toHaveStyleRule(
        'background-color',
        'var(--theme-ui-colors-primary-1)',
      )
    })
    test('color passes through as expected', () => {
      const json = renderJSON(
        <StatM styles={{ color: 'primary.1' }} color="primary.2">
          Test
        </StatM>,
      )
      expect(json).toHaveStyleRule('color', 'var(--theme-ui-colors-primary-2)')
    })
  })
})
