import { ComponentConfig } from '@measured/puck'
import { PaginationNumbers } from '@idx/design-system/base/molecules/pagination-numbers/pagination-numbers'
import { useEffect, useState } from 'react'

export const paginationNumbersFields: ComponentConfig = {
  fields: {
    currentPosition: {
      label: 'Current page',
      type: 'number',
    },
    pages: {
      label: 'Count of pages',
      type: 'number',
    },
  },

  render: ({ mode, currentPosition, pages }) => {
    const [currentPage, setCurrentPage] = useState(currentPosition - 1)

    const linksArray = []
    for (let i = 0; i < pages; i++) {
      linksArray.push(`?page-${mode}=${i + 1}`)
    }

    useEffect(() => {
      setCurrentPage(currentPosition - 1)
    }, [currentPosition])

    const pageChange = (page) => {
      setCurrentPage(page)
    }
    return (
      <PaginationNumbers
        mode={mode}
        currentPosition={currentPage}
        links={linksArray}
        onPageChange={pageChange}
      />
    )
  },
}
