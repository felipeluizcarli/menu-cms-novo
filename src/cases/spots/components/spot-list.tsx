
import { useSpots, useDeleteSpot } from "../hooks/use-spot";
import type { SpotDTO } from "../dtos/spot.dto";

import { Toast } from "@base-ui/react/toast";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

interface SpotListProps {
  onEdit: (spot: SpotDTO) => void;
  onDelete?: (id: string) => void;
}

export function SpotList({ onEdit, onDelete }: SpotListProps) {
  const {
    data: spots = [],
    isLoading,
    isError,
  } = useSpots();

  const deleteSpot = useDeleteSpot();
  const toastManager = Toast.useToastManager();

  function handleDelete(id: string) {
    if (confirm("Deseja realmente excluir esta mesa?")) {
      deleteSpot.mutate(id, {
        onSuccess: () => {
          toastManager.add({
            title: "Mesa excluída com sucesso!",
          });

          onDelete?.(id);
        },

        onError: () => {
          toastManager.add({
            title: "Erro ao excluir mesa.",
          });
        },
      });
    }
  }

  if (isLoading) {
    return <p>Carregando mesas...</p>;
  }

  if (isError) {
    return <p>Erro ao carregar mesas.</p>;
  }

  if (spots.length === 0) {
    return <p>Nenhuma mesa cadastrada.</p>;
  }

  return (
    <div className="overflow-x-auto rounded-xl border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Nome</TableHead>
            <TableHead>Situação</TableHead>
            <TableHead>Ações</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {spots.map((spot) => (
            <TableRow key={spot.id}>
              <TableCell className="font-medium">
                {spot.name}
              </TableCell>

              <TableCell>
                <Badge
                  variant={spot.active ? "default" : "secondary"}
                >
                  {spot.active ? "Ativa" : "Inativa"}
                </Badge>
              </TableCell>

              <TableCell>
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => onEdit(spot)}
                    disabled={deleteSpot.isPending}
                  >
                    Editar
                  </Button>

                  <Button
                    variant="destructive"
                    size="sm"
                    disabled={deleteSpot.isPending}
                    onClick={() => handleDelete(spot.id)}
                  >
                    Excluir
                  </Button>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
