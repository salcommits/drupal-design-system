import { ColumnsTextImage } from '@/base/molecules/columns-text-image/columns-text-image'
import { renderJSON } from 'test-utils'

describe('Columns text image', () => {
  // test('is a header tag correct', () => {
  //   const titleShort = 'Lorem ipsum dolor sit amet consectetur.'

  //   // Check header tags. Only <h3>, <h4>, and <h5> are available, all other values should render <h5>.
  //   const headers = ['H1', 'H2', 'H3', 'H4', 'H5']
  //   headers.forEach((h) => {
  //     const header = renderJSON(buildHeading(titleShort, h))
  //     const tag = ['H3', 'H4', 'H5'].includes(h) ? h : 'H5'

  //     expect(header).toHaveProperty('type', tag.toLowerCase())
  //     expect(header.children.pop()).toEqual(titleShort)
  //   })
  // })
  test('is a header truncated', () => {
    const titleLong =
      'Lorem ipsum dolor sit amet consectetur. Lorem ipsum dolor sit amet consectetur'

    const json = renderJSON(
      <ColumnsTextImage
        image={{
          src: '/assets/images/common/placeholder_1312x700.png',
          alt: 'The placeholder image.',
        }}
        title={{
          title: titleLong,
        }}
        body={<></>}
      />,
    ).children.pop()

    expect(json.children[0].children[0]).toHaveLength(60)
    expect(json.children[0].children[0].slice(-3)).toEqual('...')
  })
  test('renders with a body', () => {
    const json = renderJSON(createColumnsTextImage(2))
    expect(json).toMatchSnapshot()
  })
  test('renders without a body', () => {
    const json = renderJSON(createColumnsTextImage(2, false))
    expect(json).toMatchSnapshot()
  })
})

describe('2 columns text image', () => {
  test('renders', () => {
    const json = renderJSON(createColumnsTextImage(2))
    expect(json).toMatchSnapshot()
  })
  test('renders default', () => {
    const json = renderJSON(
      <ColumnsTextImage
        image={{
          src: '/assets/images/common/placeholder_1312x700.png',
          alt: 'The placeholder image.',
        }}
        title={{
          title: 'Lorem ipsum dolor sit amet consectetur.',
        }}
        body={<></>}
      />,
    )
    expect(json).toMatchSnapshot()
  })
  test('is properly indented', () => {
    const json = renderJSON(createColumnsTextImage(2))
    const div = json.children.pop()
    expect(div).toHaveStyleRule(
      'padding',
      'clamp(12px, calc(12px + calc(0.02403846153846154 * (100vw - 768px))), 32px)',
    )
    expect(div).toHaveStyleRule(
      'padding-left',
      'clamp(12px, calc(12px + calc(0.02403846153846154 * (100vw - 768px))), 32px)',
    )
    expect(div).toHaveStyleRule(
      'padding-right',
      'clamp(12px, calc(12px + calc(0.02403846153846154 * (100vw - 768px))), 32px)',
    )
    expect(div).toHaveStyleRule(
      'gap',
      'clamp(12px, calc(12px + calc(0.004807692307692308 * (100vw - 768px))), 16px)',
    )
  })
})

describe('3 columns text image', () => {
  test('renders', () => {
    const json = renderJSON(createColumnsTextImage(3))
    expect(json).toMatchSnapshot()
  })
  test('is properly indented', () => {
    const json = renderJSON(createColumnsTextImage(3))
    const div = json.children.pop()
    expect(div).toHaveStyleRule(
      'padding',
      'clamp(12px, calc(12px + calc(0.02403846153846154 * (100vw - 768px))), 32px)',
    )
    expect(div).toHaveStyleRule('padding-left', '0')
    expect(div).toHaveStyleRule('padding-right', '0')
    expect(div).toHaveStyleRule(
      'gap',
      'clamp(8px, calc(8px + calc(0.004807692307692308 * (100vw - 768px))), 12px)',
    )
  })
})

/**
 * Creates a molecule for the test.
 *
 * @param cols
 * @param includeBody
 */
function createColumnsTextImage(
  cols: number = 2,
  includeBody: boolean = true,
  longBody: boolean = true,
) {
  const columns = cols as 2 | 3
  const body = !longBody ? (
    <p>
      Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam pharetra
      vulputate dolor et egestas.
    </p>
  ) : (
    <p>
      Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam pharetra
      vulputate dolor et egestas. Sed scelerisque mattis dui ut iaculis.
      Praesent in nisi tortor. Quisque sed ante ullamcorper, pellentesque justo
      at, molestie arcu. Integer non lorem rhoncus, sollicitudin lacus quis,
      placerat lorem. Nulla convallis neque id ipsum
    </p>
  )
  return (
    <ColumnsTextImage
      columns={columns}
      image={{
        src: '/assets/images/common/placeholder_1312x700.png',
        alt: 'The placeholder image.',
      }}
      title={{
        title: 'Lorem ipsum dolor sit amet consectetur.',
        heading: { size: 'm', level: 'h5' },
      }}
      body={includeBody ? body : <></>}
    />
  )
}
