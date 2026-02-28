import {
    Dialog,
    DialogPanel,
    DialogTitle,
    Popover,
    PopoverButton,
    PopoverPanel,
    Transition
} from "@headlessui/react";
import {Plus, Settings, Trash2} from "lucide-react";
import {type ChangeEvent, useState} from "react";
import { Button } from "./ui/Button.tsx";
import type { Category } from "../types/types.ts";

const EMOJI_OPTIONS = ['🍽️', '🚗', '🛍️', '🎬', '💡', '🏥', '📦', '🏠', '✈️', '📚', '💪', '🎮', '☕', '🎁', '💼']
const COLOR_OPTIONS = ['#22c55e', '#3b82f6', '#eab308', '#a855f7', '#ef4444', '#06b6d4', '#f97316', '#ec4899', '#6b7280']

interface CategoryManagerProps {
    categories: Category[]
    onAddCategory: (category: { name: string; color: string; icon: string }) => void
    onDeleteCategory: (id: string) => void
}

export function CategoryManager({ categories, onAddCategory, onDeleteCategory}: CategoryManagerProps){
    const [name, setName] = useState('')
    const [color, setColor] = useState(COLOR_OPTIONS[0])
    const [icon, setIcon] = useState(EMOJI_OPTIONS[0])

    const [isEmojiDialogOpen, setIsEmojiDialogOpen] = useState(false)

    const handleSubmit = (e: ChangeEvent) => {
        e.preventDefault()
        if (!name.trim()) return

        onAddCategory({ name: name.trim(), color, icon })
        setName('')
        setColor(COLOR_OPTIONS[0])
        setIcon(EMOJI_OPTIONS[0])
    }

    return(
        <Popover>
            <PopoverButton className="border-border text-foreground bg-transparent">
                <Button className="btn btn-primary">
                    <Settings className="h-4 w-4"/>
                    <span className="sr-only">Manage categories</span>
                </Button>
            </PopoverButton>
            <PopoverPanel
                transition
                anchor="bottom"
                className="z-50 w-72 rounded-md border bg-info-content p-4 text-popover-foreground shadow-md outline-none"
            >
                <div className="space-y-4">
                    <div className="space-y-2">
                        <h4 className="font-medium leading-none text-foreground">Categories</h4>
                        <p className="text-sm text-muted-foreground">
                            Manage your expense categories
                        </p>
                    </div>
                    <div className="max-h-[220px] overflow-y-auto pr-1">
                        <div className="space-y-1.5">
                            {categories.map((cat) => (
                                <div
                                    key={cat.id}
                                    className="flex items-center justify-between gap-3 rounded-md border border-base-300/50 bg-base-200/40 px-3 py-2 text-sm hover:bg-base-200/70 transition-colors"
                                >
                                    <div className="flex items-center gap-2.5 flex-1 min-w-0">
                                        <span
                                            className="flex h-7 w-7 shrink-0 items-center justify-center rounded text-base"
                                            style={{backgroundColor: `${cat.color}33`}}
                                        >
                                          {cat.icon}
                                        </span>
                                        <span className="font-medium truncate">{cat.name}</span>
                                    </div>
                                    <button
                                        onClick={() => onDeleteCategory(cat.id)}
                                        className="btn btn-ghost btn-xs text-error/70 hover:text-error hover:bg-error/10 p-1"
                                        aria-label={`Supprimer ${cat.name}`}
                                    >
                                        <Trash2 size={14}/>
                                    </button>
                                </div>
                            ))}
                            {categories.length === 0 && (
                                <div className="py-8 text-center text-base-content/50 text-sm italic">
                                    Aucune catégorie pour le moment
                                </div>
                            )}
                        </div>
                    </div>
                    <form onSubmit={handleSubmit} className="space-y-4 pt-4 border-t border-base-300/40">
                        <div className="form-control">
                            <label className="label"><span className="label-text">Nouvelle catégorie</span></label>
                            <input
                                type="text"
                                placeholder="Nom..."
                                className="input input-bordered w-full"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                required
                            />
                        </div>
                        <div className="flex gap-3">
                            <div className="form-control space-y-2">
                                <label className="label"><span className="label-text">Icône</span></label>
                                <button
                                    type="button"
                                    className="btn btn-outline btn-lg text-3xl h-14 w-14"
                                    onClick={() => setIsEmojiDialogOpen(true)}
                                >
                                    {icon}
                                </button>
                                <Transition show={isEmojiDialogOpen}>
                                    <Dialog
                                        onClose={() => setIsEmojiDialogOpen(false)}
                                        className="relative z-[100]"
                                    >
                                        <Transition.Child
                                            enter="ease-out duration-300"
                                            enterFrom="opacity-0"
                                            enterTo="opacity-100"
                                            leave="ease-in duration-200"
                                            leaveFrom="opacity-100"
                                            leaveTo="opacity-0"
                                        >
                                            <div className="fixed inset-0 bg-black/30"/>
                                        </Transition.Child>
                                        <div className="fixed inset-0 flex items-center justify-center p-4">
                                            <Transition.Child
                                                enter="ease-out duration-300"
                                                enterFrom="opacity-0 scale-95"
                                                enterTo="opacity-100 scale-100"
                                                leave="ease-in duration-200"
                                                leaveFrom="opacity-100 scale-100"
                                                leaveTo="opacity-0 scale-95"
                                            >
                                                <DialogPanel
                                                    className="w-full max-w-xs rounded-xl bg-base-100 p-6 shadow-xl">
                                                    <DialogTitle className="text-lg font-semibold mb-4">
                                                        Choisir une icône
                                                    </DialogTitle>
                                                    <div className="grid grid-cols-5 gap-3">
                                                        {EMOJI_OPTIONS.map((emoji) => (
                                                            <Button
                                                                key={emoji}
                                                                type="button"
                                                                className={`
                                                                    btn btn-square text-3xl aspect-square
                                                                    ${icon === emoji ? 'btn-primary' : 'btn-ghost'}
                                                                  `}
                                                                onClick={() => {
                                                                    setIcon(emoji)
                                                                    setIsEmojiDialogOpen(false)
                                                                }}
                                                            >
                                                                {emoji}
                                                            </Button>
                                                        ))}
                                                    </div>
                                                    <div className="mt-6 flex justify-end">
                                                        <Button
                                                            type="button"
                                                            className="btn btn-ghost"
                                                            onClick={() => setIsEmojiDialogOpen(false)}
                                                        >
                                                            Annuler
                                                        </Button>
                                                    </div>
                                                </DialogPanel>
                                            </Transition.Child>
                                        </div>
                                    </Dialog>
                                </Transition>
                            </div>
                            <div className="flex-1 space-y-2">
                                <label className="label text-foreground">
                                    <span className="label-text">Couleur</span>
                                </label>
                                <div className="flex flex-wrap gap-1">
                                    {COLOR_OPTIONS.map((c) => (
                                        <Button
                                            key={c}
                                            type="button"
                                            className={`
                                              h-6 w-6 rounded-full border-2 ring-2 ring-offset-2 ring-offset-base-100 transition-all
                                              ${color === c ? 'ring-primary scale-110' : 'ring-transparent'}
                                            `}
                                            style={{backgroundColor: c}}
                                            onClick={() => setColor(c)}
                                        />
                                    ))}
                                </div>
                            </div>
                        </div>
                        <Button type="submit" className="btn btn-primary w-full gap-2 mt-2">
                            <Plus size={16} className="mr-1 h-3 w-3"/>
                            Ajouter
                        </Button>
                    </form>
                </div>
            </PopoverPanel>
        </Popover>
    )
}