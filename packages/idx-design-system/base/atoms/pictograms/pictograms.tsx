import Image from 'next/image'
import { ColorModesType } from '@/base/atoms/colour/utils/colour'

export const defaultPictograms = [
  'people_group',
  'chart_clipboard',
  'globe',
  'building',
  'sustainble_leaf_eco',
  'school_education_student',
  'finance_chart_increase',
  'flag_culture_location',
  'tag_shop_label',
  'briefcase_work',
]

type PictogramPropsType = {
  name: string
  mode: ColorModesType
  height: number
  width: number
}

export const Pictogram = ({
  name,
  mode,
  height,
  width,
}: PictogramPropsType) => {
  return (
    <Image
      src={`/assets/pictograms/pictogram-${name}-${mode}.svg`}
      alt={`${name}-icon`}
      height={height}
      width={width}
    />
  )
}
