import { SquarePen } from "lucide-react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "./ui/dialog"
import { Input } from "./ui/input"
import { Button } from "./ui/button"

const EditTask = () => {
  return(

    <Dialog>
      {/* Obrigatoriamente tem que colocar DialogTitle quando se usa o componente Dialog. */}
      {/* O asChild faz o componente pai aplicar seu comportamento no componente filho, usando ele como elemento principal. */}
      <DialogTrigger asChild>
        <SquarePen size={17} className="cursor-pointer" />
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Editar tarefa</DialogTitle>
        </DialogHeader>
        <div className="flex gap-2">
          <Input placeholder="Editar tarefa" />
          <Button className="cursor-pointer">Editar</Button>
        </div>
      </DialogContent>                 
    </Dialog>             
  )
}

export default EditTask