import { ComponentConfig } from '@measured/puck'
import { TabsCollection } from '@idx/design-system/base/molecules/tabs-collection/tabs-collection'
import { Div } from '@idx/design-system/base/atoms/grid/div'

export const tabsCollectionFields: ComponentConfig = {
  fields: {
    mode: {
      label: 'Mode',
      type: 'radio',
      options: [
        { label: 'Light', value: 'light' },
        { label: 'Dark', value: 'dark' },
      ],
    },
    visible: {
      label: 'Visible value',
      type: 'number',
    },
    from: {
      label: 'Start position number',
      type: 'number',
    },
    selected: {
      label: 'Selected item number',
      type: 'number',
    },
    tabs: {
      label: 'Tabs',
      type: 'array',
      getItemSummary: (item) => item.title || 'New tab',
      arrayFields: {
        title: {
          label: 'Tab title',
          type: 'text',
        },
      },
    },
  },
  render: ({ mode, tabs, visible, from, selected }) => {
    return (
      <Div styles={{ bg: mode == 'dark' ? 'base.1' : '', p: 'small2' }}>
        <TabsCollection
          mode={mode}
          tabs={tabs}
          visible={visible}
          from={from}
          selected={selected}
        />
      </Div>
    )
  },
}
