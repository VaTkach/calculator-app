import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { vi } from 'vitest'
import App from './App'

describe('App', () => {
  beforeEach(() => {
    global.fetch = vi.fn()
  })

  it('renders two inputs and two buttons', () => {
    render(<App />)
    expect(screen.getByPlaceholderText('Число A')).toBeInTheDocument()
    expect(screen.getByPlaceholderText('Число B')).toBeInTheDocument()
    expect(screen.getByText('Додати')).toBeInTheDocument()
    expect(screen.getByText('Відняти')).toBeInTheDocument()
  })

  it('displays result of addition', async () => {
    global.fetch.mockResolvedValue({
      ok: true,
      json: async () => ({ result: 8 }),
    })
    render(<App />)
    fireEvent.change(screen.getByPlaceholderText('Число A'), { target: { value: '5' } })
    fireEvent.change(screen.getByPlaceholderText('Число B'), { target: { value: '3' } })
    fireEvent.click(screen.getByText('Додати'))
    await waitFor(() =>
      expect(screen.getByTestId('result')).toHaveTextContent('8')
    )
    expect(global.fetch).toHaveBeenCalledWith(
      'http://localhost:8000/add',
      expect.objectContaining({
        method: 'POST',
        body: JSON.stringify({ a: 5, b: 3 }),
      })
    )
  })

  it('displays result of subtraction', async () => {
    global.fetch.mockResolvedValue({
      ok: true,
      json: async () => ({ result: 6 }),
    })
    render(<App />)
    fireEvent.change(screen.getByPlaceholderText('Число A'), { target: { value: '10' } })
    fireEvent.change(screen.getByPlaceholderText('Число B'), { target: { value: '4' } })
    fireEvent.click(screen.getByText('Відняти'))
    await waitFor(() =>
      expect(screen.getByTestId('result')).toHaveTextContent('6')
    )
    expect(global.fetch).toHaveBeenCalledWith(
      'http://localhost:8000/subtract',
      expect.objectContaining({
        method: 'POST',
        body: JSON.stringify({ a: 10, b: 4 }),
      })
    )
  })
})
