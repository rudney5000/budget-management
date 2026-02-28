import React, {useState, Fragment} from 'react'
import {Dialog, Transition, Listbox} from '@headlessui/react'
import {Plus, Check, ChevronDown} from 'lucide-react'
import type { Category } from '../types/types'

interface ExpenseFormProps {
  categories: Category[]
  onAddExpense: (expense: {
      description: string
      amount: number
      category: string
      date: string
  }) => void
}

export function ExpenseForm({categories, onAddExpense}: ExpenseFormProps) {
  const [open, setOpen] = useState(false)
  const [description, setDescription] = useState('')
  const [amount, setAmount] = useState('')
  const [category, setCategory] = useState<Category | null>(null)
  const [date, setDate] = useState(new Date().toISOString().split('T')[0])

  const handleSubmit = (e: React.FormEvent) => {
      e.preventDefault()
      if (!description || !amount || !category) return

      onAddExpense({
          description,
          amount: parseFloat(amount),
          category: category.name,
          date,
      })

      setDescription('')
      setAmount('')
      setCategory(null)
      setDate(new Date().toISOString().split('T')[0])
      setOpen(false)
  }

  return (
    <>
      <button
          onClick={() => setOpen(true)}
          className="btn btn-primary gap-2"
      >
          <Plus className="h-4 w-4"/>
          Add Expense
      </button>

      <Transition appear show={open} as={Fragment}>
        <Dialog as="div" className="relative z-50" onClose={setOpen}>
          <Transition.Child
              as={Fragment}
              enter="ease-out duration-300"
              enterFrom="opacity-0"
              enterTo="opacity-100"
              leave="ease-in duration-200"
              leaveFrom="opacity-100"
              leaveTo="opacity-0"
          >
              <div className="fixed inset-0 bg-black/25"/>
          </Transition.Child>

          <div className="fixed inset-0 overflow-y-auto">
            <div className="flex min-h-full items-center justify-center p-4 text-center">
              <Transition.Child
                as={Fragment}
                enter="ease-out duration-300"
                enterFrom="opacity-0 scale-95"
                enterTo="opacity-100 scale-100"
                leave="ease-in duration-200"
                leaveFrom="opacity-100 scale-100"
                leaveTo="opacity-0 scale-95"
              >
                <Dialog.Panel
                  className="w-full max-w-md transform overflow-hidden rounded-2xl bg-base-100 p-6 text-left align-middle shadow-xl transition-all">
                  <Dialog.Title as="h3" className="text-lg font-medium leading-6 mb-4">
                      Add New Expense
                  </Dialog.Title>

                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="form-control w-full">
                        <label className="label">
                            <span className="label-text">Description</span>
                        </label>
                        <input
                            type="text"
                            placeholder="What did you spend on?"
                            className="input input-primary w-full"
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            required
                        />
                    </div>

                    <div className="form-control w-full">
                        <label className="label">
                            <span className="label-text">Amount ($)</span>
                        </label>
                        <input
                            type="number"
                            step="0.01"
                            min="0"
                            placeholder="0.00"
                            className="input input-primary w-full"
                            value={amount}
                            onChange={(e) => setAmount(e.target.value)}
                            required
                        />
                    </div>

                    <div className="form-control w-full">
                      <label className="label">
                          <span className="label-text">Category</span>
                      </label>
                      <Listbox value={category} onChange={setCategory}>
                        <div className="relative">
                            <Listbox.Button
                                className="input input-bordered w-full flex items-center justify-between"
                            >
                                <span className={category ? 'flex items-center gap-2' : 'text-base-content/50'}>
                                  {category ? (
                                      <>
                                          <span>{category.icon}</span>
                                          <span>{category.name}</span>
                                      </>
                                  ) : (
                                      'Select a category'
                                  )}
                                </span>
                                <ChevronDown className="h-4 w-4"/>
                            </Listbox.Button>
                            <Transition
                                as={Fragment}
                                leave="transition ease-in duration-100"
                                leaveFrom="opacity-100"
                                leaveTo="opacity-0"
                            >
                                <Listbox.Options
                                  className="absolute z-10 mt-1 max-h-60 w-full overflow-auto rounded-lg bg-base-100 shadow-lg border border-base-300">
                                  {categories.map((cat) => (
                                    <Listbox.Option
                                      key={cat.id}
                                      value={cat}
                                      className={({active}) =>
                                          `relative cursor-pointer select-none py-2 pl-10 pr-4 ${
                                              active ? 'bg-primary text-primary-content' : ''
                                          }`
                                      }
                                    >
                                      {({selected}) => (
                                        <>
                                          <span className="flex items-center gap-2">
                                            <span>{cat.icon}</span>
                                            <span className={selected ? 'font-medium' : 'font-normal'}>
                                              {cat.name}
                                            </span>
                                          </span>
                                            {selected && (
                                                <span
                                                    className="absolute inset-y-0 left-0 flex items-center pl-3"
                                                >
                                                  <Check className="h-4 w-4"/>
                                                </span>
                                            )}
                                        </>
                                      )}
                                    </Listbox.Option>
                                  ))}
                                </Listbox.Options>
                            </Transition>
                        </div>
                      </Listbox>
                    </div>

                    <div className="form-control w-full">
                      <label className="label">
                        <span className="label-text">Date</span>
                      </label>
                      <input
                        type="date"
                        className="input input-primary w-full"
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        required
                      />
                    </div>

                    <button type="submit" className="btn btn-primary w-full">
                      Add Expense
                    </button>
                  </form>
                </Dialog.Panel>
              </Transition.Child>
            </div>
          </div>
        </Dialog>
      </Transition>
    </>
  )
}