"use client";
import { Button } from "@/components/ui/button";
import {
  ArrowDownRight,
  Check,
  List,
  ListChecks,
  Plus,
  Sigma,
  Trash,
} from "lucide-react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "../components/ui/alert-dialog";
import { Badge } from "../components/ui/badge";
import { Card, CardContent, CardHeader } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Separator } from "../components/ui/separator";
import EditTask from "../components/edit-task";
import { getTasks } from "../actions/get-tasks-from-bd";
import { useState, useEffect } from "react";
import { Tasks } from "../generated/prisma/client";
import { NewTask } from "../actions/add-task";

function Home() {
  //Busca um array de tarefas do banco de dados e armazena no estado taskList
  const [taskList, setTaskList] = useState<Tasks[]>([])
  const [task, setTask] = useState<string>('')


  // Função para buscar as tarefas do banco de dados. Tem que ser async pq a função getTasks é async.
  const handleGetTasks = async () => {
    try {
      const tasks = await getTasks();
      if(!tasks) return;
      setTaskList(tasks);
    } catch (error) {
      throw error
    }
  }

  const handleAddTask = async () => {
    try {
      if(task.length === 0 || !task) {
        return;
      }

      const myNewTask = await NewTask(task);
      
      if(!myNewTask) return;
      // Atualiza a lista de tarefas após adicionar uma nova tarefa
      await handleGetTasks()
    } catch (error) {
      throw error
    }
  
  }

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    handleGetTasks()
  }, [])

  return (
    <main className="w-full h-screen bg-gray-100 flex justify-center items-center">
      <Card className="w-lg">
        <CardHeader className="flex gap-2">
          <Input placeholder="Adicionar tarefa" onChange={(e)=> {setTask(e.target.value)}}/>
          <Button variant="default" className="cursor-pointer" onClick={handleAddTask}>
            {" "}
            <Plus /> Cadastrar
          </Button>
        </CardHeader>



        <CardContent>
          <Separator className="mb-4" />
          <div className="flex gap-2">
            <Badge className="cursor-pointer" variant="default">
              <List /> Todas
            </Badge>
            <Badge className="cursor-pointer" variant="outline">
              <ArrowDownRight /> Não finalizadas
            </Badge>
            <Badge className="cursor-pointer" variant="outline">
              <Check /> Concluidas
            </Badge>
          </div>

          <div className="mt-4 border-b-1">

            {taskList.map(task => (
              //coloca uma borda no top
              <div className="h-14 flex justify-between items-center border-t-1" key ={task.id}>
                <div className="w-1 h-full bg-green-300"></div>
                <p className="flex-1 px-2 text-sm">{task.task}</p>
                <div className="flex gap-2 items-center">
                  <EditTask />
                  <Trash size={17} className="cursor-pointer" />
                </div>
              </div>
            ))}

          </div>

          {/* Rodape */}
          <div className="flex justify-between mt-4">
            <div className="flex gap-2 items-center">
              <ListChecks size={18} />
              <p className="text-sm">Tarefas concluidas (3/3)</p>
            </div>
            <Button className="text-xs h-7 cursor-pointer" variant="outline">
              <Trash /> Limpar tarefas concluidas
            </Button>
          </div>

          <div className="h-2 w-full bg-gray-100 mt-4 rounded-md">
            <div
              className="h-full bg-blue-500 rounded-md"
              style={{ width: "50%" }}
            ></div>
          </div>

          <div className="flex justify-end items-center mt-2 gap-2">
            <Sigma size={18} />
            <p className="text-xs">3 tarefas no total</p>
          </div>

          {/* asChild faz o AlertDialogTrigger usar o Button como botão principal,
          sem criar um botão extra. O asChild faz o componente pai aplicar seu comportamento no componente filho, usando ele como elemento principal. */}
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button>Abrir</Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>
                  Tem certeza que deseja excluir x items?
                </AlertDialogTitle>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogAction>Sim</AlertDialogAction>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </CardContent>
      </Card>
    </main>
  );
}

export default Home;
