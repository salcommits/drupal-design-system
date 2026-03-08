import { Flex } from '@/base/atoms/grid/flex'
import {
  StatFullItem,
  FullStatItemPropsType,
} from '@/base/molecules/stat-full/stat-full'
import {
  BodyS,
  DynamicDisplay,
  DynamicHeadingStyleType,
} from '@/base/atoms/typography/typography'
import { Grid } from '@/base/atoms/grid/grid'

type TitleProps = {
  title: string
  heading: DynamicHeadingStyleType
}

type StatsRowPropsType = {
  stats: FullStatItemPropsType[]
  title?: TitleProps
  intro?: string
  align: 'left' | 'center'
}

export const StatsRow = ({ stats, title, intro, align }: StatsRowPropsType) => {
  const statsCount = stats.length
  return (
    <Flex
      variant={`stats-row`}
      styles={{
        gap: 'medium3',
        alignItems: align,
      }}
    >
      <Flex
        styles={{
          gap: 'small3',
          alignItems: align,
          justifyContent: align,
          textAlign: align,
        }}
        className="intro"
      >
        {title && (
          <DynamicDisplay
            size={title.heading.size}
            heading={title.heading.level}
          >
            {title.title}
          </DynamicDisplay>
        )}
        {intro && <BodyS>{intro}</BodyS>}
      </Flex>

      <Grid
        styles={{
          gap: ['medium1', 'small1', '32px'],
        }}
        columns={[
          'none',
          `repeat(${statsCount >= 4 ? '2' : statsCount}, 1fr)`,
          `repeat(${statsCount}, 1fr)`,
        ]}
        className="stats-row-list"
      >
        {stats.map((stat, index) => {
          return (
            <StatFullItem
              key={`stat-${index}`}
              pictogram={stat.pictogram}
              stat={stat.stat}
              title={stat.title}
              body={stat.body}
              link={stat.link}
            />
          )
        })}
      </Grid>
    </Flex>
  )
}
