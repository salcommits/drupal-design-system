import Image from 'next/image'
import { Div } from '@/base/atoms/grid/div'
import { ThemeUIStyleObject } from 'theme-ui'
import { ColorModesType } from '@/base/atoms/colour/utils/colour'

export const defaultIcons = [
  'chevron_up',
  'chevron_down',
  'chevron_left',
  'chevron_right',
  'arrow_up',
  'arrow_down',
  'arrow_left',
  'arrow_right',
  'arrow_up_left',
  'arrow_up_right',
  'arrow_down_left',
  'arrow_down_right',
  'call',
  'mail',
  'send',
  'brand_linkedin',
  'brand_facebook',
  'brand_google',
  'brand_twitter',
  'brand_instagram',
  'share',
  'star',
  'play',
  'pause',
  'add',
  'remove',
  'check',
  'close',
  'menu',
  'filter',
  'open_in_new',
  'chat2_note',
  'setting',
  'open_in_full',
  'date',
  'link',
  'search',
  'arrow_in_down',
  'location',
  'language',
]

type IconsPropsType = {
  name: string
  mode: ColorModesType
  height: number
  width: number
  styles?: ThemeUIStyleObject
}

export const Icon = ({ name, mode, height, width, styles }: IconsPropsType) => {
  return (
    <Div styles={{ ...styles, height: height }}>
      <Image
        src={`/assets/icons/icon-${name}-${mode}.svg`}
        alt={`${name}-icon`}
        height={height}
        width={width}
      />
    </Div>
  )
}
