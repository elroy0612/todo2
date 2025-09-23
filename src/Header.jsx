import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { Menu } from "lucide-react"

export default function Header() {
    return (
        <div className='relative h-14 flex items-center bg-[rgb(159,79,234)] text-white'>
            <Sheet>
            <SheetTrigger asChild>
                <button type='button' aria-label="Open menu" className='absolute left-4 text-white'>
                <Menu className='w-6 h-6' />
                <span className='sr-only'>Open menu</span>
                </button>
            </SheetTrigger>

            <SheetContent side='left' className='w-72 bg-white'>
                <nav className="py-4 space-y-2">
                <a className="block hover:underline text-black" href="#">대시보드</a>
                <a className="block hover:underline text-black" href="#">스케줄</a>
                <a className="block hover:underline text-black" href="#">세팅</a>
                </nav>
            </SheetContent>
            </Sheet>
            <h1 className='w-full text-center font-semibold text-lg'>Website todo</h1>
        </div>
    )
}