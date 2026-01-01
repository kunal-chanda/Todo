import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import TodoItem from './TodoItem'

describe('TodoItem', () => {
  const mockTodo = {
    id: 1,
    text: 'Test Todo Item',
  }

  const mockOnDelete = vi.fn()

  it('renders the todo text', () => {
    render(<TodoItem todo={mockTodo} onDelete={mockOnDelete} />)
    expect(screen.getByText('Test Todo Item')).toBeInTheDocument()
  })

  it('calls onDelete when cross button is clicked', async () => {
    const user = userEvent.setup()
    render(<TodoItem todo={mockTodo} onDelete={mockOnDelete} />)
    
    const deleteButton = screen.getByTestId('delete-button-1')
    await user.click(deleteButton)

    expect(mockOnDelete).toHaveBeenCalledTimes(1)
    expect(mockOnDelete).toHaveBeenCalledWith(1)
  })

  it('has correct test ids', () => {
    render(<TodoItem todo={mockTodo} onDelete={mockOnDelete} />)
    expect(screen.getByTestId('todo-item-1')).toBeInTheDocument()
    expect(screen.getByTestId('todo-text-1')).toBeInTheDocument()
    expect(screen.getByTestId('delete-button-1')).toBeInTheDocument()
  })

  it('has accessible aria-label for delete button', () => {
    render(<TodoItem todo={mockTodo} onDelete={mockOnDelete} />)
    const deleteButton = screen.getByLabelText('Delete Test Todo Item')
    expect(deleteButton).toBeInTheDocument()
  })
})
