import { Icon } from '@/base/atoms/icons/icons'
import { Div } from '@/base/atoms/grid/div'
import { MouseEventHandler, useState } from 'react'
import { Link } from '@/base/atoms/interactive-typography/interactive-typography'
import { ActionButton } from '@/base/molecules/buttons/buttons'
import { BodySBold } from '@/base/atoms/typography/typography'

export type SearchLinkProps = {
  title: string
  url: string
}

export type SearchResults = {
  pages: SearchLinkProps[]
  search: SearchLinkProps[]
}

export const Search = ({
  closeCallback,
  fetchFunction,
}: {
  closeCallback: MouseEventHandler
  fetchFunction?: (
    input: string,
  ) => Promise<{ pages: SearchLinkProps[]; search: SearchLinkProps[] }>
}) => {
  const [input, setInput] = useState('')
  const [results, setResults] = useState<SearchResults>({
    pages: [],
    search: [],
  })

  const fetchData = (value: string) => {
    if (fetchFunction) {
      fetchFunction(value)
        .then((results: SearchResults) => {
          setResults(results)
        })
        .catch(
          /* istanbul ignore next */ (error) => {
            console.log(error)
            setResults({ pages: [], search: [] })
          },
        )
    }
  }

  const handleChange = (value: string) => {
    fetchData(value)
    setInput(value)
  }

  const getHighlightedText = (text: string, highlight: string) => {
    // Split text on highlight term, include term itself into parts, ignore case
    const parts = text.split(new RegExp(`(${highlight})`, 'gi'))
    return (
      <span>
        {parts.map((part) =>
          part.toLowerCase() === highlight.toLowerCase() ? (
            <b key={'highlighted'}>{part}</b>
          ) : (
            part
          ),
        )}
      </span>
    )
  }

  return (
    <Div variant={'search'} className="search-wrapper">
      <Div className={'search-wrapper-tint'}>
        <Div className={'search-input-wrapper'}>
          <Icon
            styles={{ padding: '8px', boxSizing: 'content-box' }}
            name="search"
            height={20}
            width={20}
            mode={'light'}
          />
          <input
            className={'search-input'}
            placeholder="Search"
            name={'search'}
            value={input}
            onChange={(e) => handleChange(e.target.value)}
          />
          <ActionButton
            className={'search-close'}
            title={'Close search'}
            onClick={(e) => closeCallback(e)}
          >
            <Icon
              styles={{ padding: '8px', boxSizing: 'content-box' }}
              name={'close'}
              mode={'light'}
              height={20}
              width={20}
            />
          </ActionButton>
        </Div>
        {input.length >= 2 && (
          <>
            {results.pages.length > 0 && (
              <Div className="search-results-list-wrapper" key={'pages'}>
                <BodySBold>Suggested pages</BodySBold>
                <Div className="search-results-list">
                  {results.pages.map((result, id) => {
                    return (
                      <Div className={'search-result'} key={id}>
                        <Link
                          variant={'nav.s.light'}
                          text={
                            <>
                              <Icon
                                name={'chevron_right'}
                                mode={'light'}
                                height={20}
                                width={20}
                              />
                              {getHighlightedText(result.title, input)}
                            </>
                          }
                          href={result.url}
                          className="search-result"
                        />
                      </Div>
                    )
                  })}
                </Div>
              </Div>
            )}
            {results.search.length > 0 && (
              <Div className="search-results-list-wrapper" key={'search'}>
                <BodySBold>Suggested searches</BodySBold>
                <Div className="search-results-list">
                  {results.search.map((result, id) => {
                    return (
                      <Div className={'search-result'} key={id}>
                        <Link
                          variant={'nav.s.light'}
                          text={
                            <>
                              <Icon
                                name={'search'}
                                mode={'light'}
                                height={20}
                                width={20}
                              />
                              {getHighlightedText(result.title, input)}
                            </>
                          }
                          href={result.url}
                          className="search-result"
                        />
                      </Div>
                    )
                  })}
                </Div>
              </Div>
            )}
          </>
        )}
      </Div>
    </Div>
  )
}
