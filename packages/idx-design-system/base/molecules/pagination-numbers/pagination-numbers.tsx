import { Text } from 'theme-ui'
import {
  ArrowButtonLeft,
  ArrowButtonRight,
} from '../arrows-buttons/arrows-buttons'
import { Link } from '@/base/atoms/interactive-typography/interactive-typography'
import { Flex } from '@idx/design-system/base/atoms/grid/flex'
import { ColorModesType } from '@/base/atoms/colour/utils/colour'

export const PaginationNumbers = ({
  currentPosition,
  links,
  mode = 'light',
  onPageChange = undefined,
}: {
  currentPosition: number
  links: string[]
  mode?: ColorModesType
  onPageChange?: ((page: number) => void | Promise<void>) | undefined
}) => {
  const truncationOffset = 5
  const renderPageNumbers = (start: number, end: number) => {
    return links.slice(start, end).map((href, count) => (
      <Link
        href={href}
        {...(onPageChange && {
          onClick: (e) => {
            e.preventDefault
            onPageChange(start + count)
          },
        })}
        text={`${start + count + 1}`}
        title={`Page ${start + count + 1}`}
        active={currentPosition === start + count}
        variant={`pagination-numbers-${mode}`}
        key={`pagination-numbers-${start + count}`}
      />
    ))
  }

  return (
    <Flex>
      {currentPosition >= 1 && (
        <ArrowButtonLeft
          mode={mode}
          key={`pagination-numbers-left`}
          transparent
          href={links[currentPosition - 1]}
          {...(onPageChange && {
            onClick: (e) => {
              e.preventDefault
              onPageChange(currentPosition - 1)
            },
          })}
        />
      )}
      {links.length <= truncationOffset
        ? renderPageNumbers(0, links.length)
        : currentPosition < truncationOffset - 1
        ? [
            renderPageNumbers(0, currentPosition + 3),
            <PaginationNumbersEllipsis
              mode={mode}
              key={`pagination-numbers-ellipsis-1`}
            />,
            renderPageNumbers(links.length - 1, links.length),
          ]
        : currentPosition <= links.length - truncationOffset &&
          currentPosition >= truncationOffset - 1
        ? [
            renderPageNumbers(0, 1),
            <PaginationNumbersEllipsis
              mode={mode}
              key={`pagination-numbers-ellipsis-2`}
            />,
            renderPageNumbers(currentPosition - 2, currentPosition + 3),
            <PaginationNumbersEllipsis
              mode={mode}
              key={`pagination-numbers-ellipsis-3`}
            />,
            renderPageNumbers(links.length - 1, links.length),
          ]
        : [
            renderPageNumbers(0, 1),
            <PaginationNumbersEllipsis
              mode={mode}
              key={`pagination-numbers-ellipsis-4`}
            />,
            renderPageNumbers(currentPosition - 2, links.length),
          ]}
      {currentPosition < links.length - 1 && (
        <ArrowButtonRight
          mode={mode}
          key={`pagination-numbers-right`}
          transparent
          href={links[currentPosition + 1]}
          {...(onPageChange && {
            onClick: (e) => {
              e.preventDefault
              onPageChange(currentPosition + 1)
            },
          })}
        />
      )}
    </Flex>
  )
}

const PaginationNumbersEllipsis = ({ mode }: { mode: ColorModesType }) => {
  return <Text variant={`links.pagination-ellipsis-${mode}`}>...</Text>
}
