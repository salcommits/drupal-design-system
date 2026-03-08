import { renderJSON } from 'test-utils'
import { MenuIntro } from '@/base/molecules/menu-intro/menu-intro'
import { SimpleLinkButton } from '@/base/molecules/buttons/buttons'

describe('MenuIntro', () => {
  test('render MenuIntro', () => {
    const json = renderJSON(
      <MenuIntro title="title" description="description">
        <SimpleLinkButton>Button</SimpleLinkButton>
      </MenuIntro>,
    )
    expect(json).toMatchSnapshot()
  })
})
