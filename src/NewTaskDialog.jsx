import { useState } from "react"
import axios from "axios"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle, DialogTrigger, DialogClose } from "@/components/ui/dialog"
import { Plus } from "lucide-react"

export default function NewTaskDialog({ onAdd }) {
  const [open, setOpen] = useState(false)
  const [task, setTask] = useState("")

  return (
        <Dialog open={open} onOpenChange={(o) => {setOpen(o) 
        if (o) setTask("")}}>
            <DialogTrigger asChild>
              <Button 
                className="rounded-full bg-[#9F4FEA] hover:bg-[#8741C7] text-white font-semibold px-6 py-3 focus-visible:ring-0 focus-visible:ring-offset-0"
                onClick={ () => setTask("")} // 클릭을 할 때마다 전에 남아있는 값 초기화
              >
                <Plus className="w-4 h-4 mr-2" />
                New task
              </Button>    
            </DialogTrigger>

            <DialogContent className="sm:max-w-[520px] bg-white">
              <DialogHeader>
                <DialogTitle>새로운 할 일 추가</DialogTitle>
              </DialogHeader>
              
              <form
                onSubmit={async (e) => {
                  e.preventDefault();
                  const text = task.trim()
                  if (!text) { // 공백만 입력 시 닫음
                    setOpen(false);
                    return;
                  }

                  const res = await axios.post("/api/todo", {text}, {
                    headers: {"Content-Type": "application/json"}
                  }) 
                  onAdd?.(res.data ?? {text});

                  setTask("");
                  setOpen(false);  // 성공시에만 닫기
                }}
              >
                <div className="mt-3">
                  <Input 
                    autoFocus placeholder="할 일을 입력하세요"
                    value={task} onChange={(e) => setTask(e.target.value)}
                  />
                </div>

                <DialogFooter className="mt-4">
                  <DialogClose asChild>
                    <Button className="bg-[salmon]">취소</Button>
                  </DialogClose>
                  <Button type="submit" className="bg-[skyblue]">추가</Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>
    )
}