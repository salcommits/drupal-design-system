import { Flex } from '@/base/atoms/grid/flex'
import {
  ArrowButtonLeft,
  ArrowButtonRight,
} from '@/base/molecules/arrows-buttons/arrows-buttons'
import { Label } from '@/base/atoms/typography/typography'
import { ColorModesType } from '@/base/atoms/colour/utils/colour'

type CarouselArrowsPropsType = {
  current?: number
  total?: number
  onIncrement?: () => void
  onDecrement?: () => void
  mode?: ColorModesType
}

export const CarouselArrows = ({
  current = 1,
  total = 1,
  onIncrement,
  onDecrement,
  mode = 'light',
}: CarouselArrowsPropsType) => {
  const color = mode === 'dark' ? 'base.5' : 'base.1'

  return (
    <Flex>
      <Label color={color}>
        {/* TODO: support multilingual strings. */}
        {current} of {total}
      </Label>
      <Flex
        styles={{
          justifyContent: 'flex-start',
          alignItems: 'flex-start',
          gap: 0,
        }}
      >
        <ArrowButtonLeft
          mode={mode}
          height={15}
          width={15}
          onClick={onDecrement}
        />
        <ArrowButtonRight
          mode={mode}
          height={15}
          width={15}
          onClick={onIncrement}
        />
      </Flex>
    </Flex>
  )
}
