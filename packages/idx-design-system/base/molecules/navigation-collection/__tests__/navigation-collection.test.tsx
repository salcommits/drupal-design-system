import { NavigationCollection } from '@/base/molecules/navigation-collection/navigation-collection'
import { NavigationItem } from '@/base/molecules/navigation-items/navigation-items'
import { renderJSON } from 'test-utils'
describe('Text links (light)', () => {
  test('renders', () => {
    const json = renderJSON(
      <NavigationCollection>
        <NavigationItem>Link 1</NavigationItem>
        <NavigationItem>Link 2</NavigationItem>
        <NavigationItem>Link 3</NavigationItem>
      </NavigationCollection>,
    )
    expect(json).toMatchSnapshot()
  })
  test('has correct css', () => {
    const json = renderJSON(
      <NavigationCollection>
        <NavigationItem>Link 1</NavigationItem>
        <NavigationItem>Link 2</NavigationItem>
        <NavigationItem>Link 3</NavigationItem>
      </NavigationCollection>,
    )
    expect(json).toHaveStyleRule('display', 'flex')
    expect(json).toHaveStyleRule(
      'gap',
      'clamp(12px, calc(12px + calc(0.004807692307692308 * (100vw - 768px))), 16px)',
    )
  })
  test('has inline styles', () => {
    const json = renderJSON(
      <NavigationCollection styles={{ justifyContent: 'flex-end' }}>
        <NavigationItem>Link 1</NavigationItem>
        <NavigationItem>Link 2</NavigationItem>
        <NavigationItem>Link 3</NavigationItem>
      </NavigationCollection>,
    )
    expect(json).toMatchSnapshot()
  })
})
