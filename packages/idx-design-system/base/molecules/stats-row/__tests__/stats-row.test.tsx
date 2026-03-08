import { StatsRow } from '@/base/molecules/stats-row/stats-row'
import { renderJSON } from 'test-utils'

describe('StatsRow', () => {
  const statsItems = [
    {
      pictogram: 'group_people',
      stat: '100',
      title: 'Stat 1',
      body: 'Description 1',
      link: {
        url: '/stat1',
        text: 'Stat 1',
      },
    },
    {
      pictogram: 'group_people',
      stat: '200',
      title: 'Stat 2',
      body: 'Description 2',
      link: {
        url: '/stat2',
        text: 'Stat 2',
      },
    },
    {
      pictogram: 'group_people',
      stat: '300',
      title: 'Stat 3',
      body: 'Description 3',
      link: {
        url: '/stat3',
        text: 'Stat 3',
      },
    },
    {
      pictogram: 'group_people',
      stat: '400',
      title: 'Stat 4',
      body: 'Description 4',
      link: {
        url: '/stat4',
        text: 'Stat 4',
      },
    },
  ]

  test('is rendered in light (default) mode', () => {
    const json = renderJSON(
      <StatsRow
        align="center"
        title={{
          title: 'Stats',
          heading: { size: 's', level: 'h3' },
        }}
        intro="Intro text"
        stats={statsItems}
      />,
    )
    expect(json).toMatchSnapshot()
    expect(json).toHaveStyleRule('color', 'var(--theme-ui-colors-base-2)')
  })

  test('renders the title and intro text correctly', () => {
    const json = renderJSON(
      <StatsRow
        align="center"
        title={{
          title: 'Stats',
          heading: { size: 's', level: 'h3' },
        }}
        intro="Intro text"
        stats={statsItems}
      />,
    )
    expect(json).toMatchSnapshot()
    expect(json.children[0].children).toHaveLength(2)
    expect(json.children[0].children[0]).toHaveProperty('type', 'h3')
    expect(json.children[0].children[0].children[0]).toContain('Stats')
    expect(json.children[0].children[1]).toHaveProperty('type', 'p')
    expect(json.children[0].children[1].children[0]).toContain('Intro text')
  })

  test('title and intro text aligned center', () => {
    const json = renderJSON(
      <StatsRow
        align="center"
        title={{
          title: 'Stats',
          heading: { size: 's', level: 'h3' },
        }}
        intro="Intro text"
        stats={statsItems}
      />,
    )
    expect(json).toMatchSnapshot()
    expect(json).toHaveStyleRule('align-items', 'center')
    expect(json.children[0]).toHaveStyleRule('text-align', 'center')
  })

  test('title and intro text aligned left', () => {
    const json = renderJSON(
      <StatsRow
        align="left"
        title={{
          title: 'Stats',
          heading: { size: 's', level: 'h3' },
        }}
        intro="Intro text"
        stats={statsItems}
      />,
    )
    expect(json).toMatchSnapshot()
    expect(json).toHaveStyleRule('align-items', 'left')
    expect(json.children[0]).toHaveStyleRule('text-align', 'left')
  })

  test('renders the stats correctly with 4 column', () => {
    const json = renderJSON(
      <StatsRow
        align="left"
        title={{
          title: 'Stats',
          heading: { size: 's', level: 'h3' },
        }}
        intro="Intro text"
        stats={statsItems}
      />,
    )
    expect(json).toMatchSnapshot()
    // For mobile layout, there should be no columns
    expect(json.children[1].children[0]).toHaveStyleRule(
      'grid-template-columns',
      'none',
    )
    // Tabled layout shoyld be 2 columns
    expect(json.children[1].children[0]).toHaveStyleRule(
      'grid-template-columns',
      'repeat(2, 1fr)',
      {
        media: '(min-width: 768px)',
      },
    )
    // Desktop layout should be 4 columns
    expect(json.children[1].children[0]).toHaveStyleRule(
      'grid-template-columns',
      'repeat(4, 1fr)',
      {
        media: '(min-width: 1024px)',
      },
    )
  })

  test('renders the stats correctly with 3 column', () => {
    const json = renderJSON(
      <StatsRow
        align="left"
        title={{
          title: 'Stats',
          heading: { size: 's', level: 'h3' },
        }}
        intro="Intro text"
        stats={statsItems.slice(0, 3)}
      />,
    )
    expect(json).toMatchSnapshot()
    // For mobile layout, there should be no columns
    expect(json.children[1].children[0]).toHaveStyleRule(
      'grid-template-columns',
      'none',
    )
    // Tabled layout shoyld be 3 columns
    expect(json.children[1].children[0]).toHaveStyleRule(
      'grid-template-columns',
      'repeat(3, 1fr)',
      {
        media: '(min-width: 768px)',
      },
    )
    // Desktop layout should be 3 columns
    expect(json.children[1].children[0]).toHaveStyleRule(
      'grid-template-columns',
      'repeat(3, 1fr)',
      {
        media: '(min-width: 1024px)',
      },
    )
  })

  test('renders the stats correctly with 2 column', () => {
    const json = renderJSON(
      <StatsRow
        align="left"
        title={{
          title: 'Stats',
          heading: { size: 's', level: 'h3' },
        }}
        intro="Intro text"
        stats={statsItems.slice(0, 2)}
      />,
    )
    expect(json).toMatchSnapshot()
    // For mobile layout, there should be no columns
    expect(json.children[1].children[0]).toHaveStyleRule(
      'grid-template-columns',
      'none',
    )
    // Tabled layout shoyld be 3 columns
    expect(json.children[1].children[0]).toHaveStyleRule(
      'grid-template-columns',
      'repeat(2, 1fr)',
      {
        media: '(min-width: 768px)',
      },
    )
    // Desktop layout should be 3 columns
    expect(json.children[1].children[0]).toHaveStyleRule(
      'grid-template-columns',
      'repeat(2, 1fr)',
      {
        media: '(min-width: 1024px)',
      },
    )
  })
})
