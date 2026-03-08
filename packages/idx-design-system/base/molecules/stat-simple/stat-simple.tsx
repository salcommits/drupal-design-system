import { Flex } from '@/base/atoms/grid/flex'
import { BodyMBold, StatL } from '@/base/atoms/typography/typography'

type StatsSimplePropsType = {
  stat?: string
  body?: string
  align?: 'left' | 'center'
}

export const StatSimpleItem = ({
  stat,
  body,
  align = 'left',
}: StatsSimplePropsType) => {
  return (
    <Flex
      variant={`stat-simple`}
      styles={{
        gap: 'xsmall1',
        alignItems: align == 'left' ? 'flex-start' : 'center',
        textAlign: align === 'left' ? 'left' : 'center',
      }}
    >
      {stat && <StatL>{stat}</StatL>}
      {body && <BodyMBold>{body}</BodyMBold>}
    </Flex>
  )
}
