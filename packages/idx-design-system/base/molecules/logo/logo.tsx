import Image from 'next/image'
import { Div } from '@/base/atoms/grid/div'
import { ColorModesType } from '@/base/atoms/colour/utils/colour'

type LogoPropsType = {
  alt: string
  width: number
  height: number
  mode?: ColorModesType
  ext?: 'png' | 'svg'
}

export const Logo = ({
  alt,
  width,
  height,
  mode = 'dark',
  ext = 'svg',
}: LogoPropsType) => {
  return (
    <Div styles={{ maxWidth: '224px' }}>
      <Image
        src={`/assets/logo/logo-${mode}.${ext}`}
        alt={alt}
        width={width}
        height={height}
      />
    </Div>
  )
}
