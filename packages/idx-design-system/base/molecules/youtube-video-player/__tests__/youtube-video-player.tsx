import { render, fireEvent, waitFor } from '@testing-library/react'
import '@testing-library/jest-dom'
import { YouTubeVideoPlayer } from '@/base/molecules/youtube-video-player/youtube-video-player'
import { renderJSON } from 'test-utils'

describe('YouTube Component', () => {
  test('renders default', () => {
    const id = 'X1IY1s8Jj24'
    const title = 'Investis Digital - Connect.ID Intelligence'
    const json = renderJSON(<YouTubeVideoPlayer id={id} title={title} />)
    expect(json).toMatchSnapshot()
  })
  test('renders with thumbnail and plays video on button click', async () => {
    const id = 'X1IY1s8Jj24'
    const title = 'Investis Digital - Connect.ID Intelligence'
    const thumbnail = '/assets/images/common/placeholder_1312x700.png'

    const { getByLabelText, getByRole } = render(
      <YouTubeVideoPlayer id={id} title={title} thumbnail={thumbnail} />,
    )

    // Check if the article tag has the correct background image
    const thumbnailContainer = getByRole('article')
    const backgroundImage = getComputedStyle(thumbnailContainer).backgroundImage
    expect(backgroundImage).toContain(thumbnail)

    // Check if the play button is present
    const playButton = getByLabelText(`Watch ${title}`)
    expect(playButton).toBeInTheDocument()

    // Simulate a click on the play button
    fireEvent.click(playButton)
    // Wait for the iframe to be present in the document
    await waitFor(() => {
      const iframe = document.querySelector(`iframe[title="${title}"]`)
      // Check if the iframe is present after the click
      expect(iframe).toBeInTheDocument()
    })
  })
})
