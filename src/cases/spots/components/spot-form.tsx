
import { useState } from "react";
import type { SyntheticEvent } from "react";
import { Toast } from "@base-ui/react/toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import type { SpotDTO } from "../dtos/spot.dto";
import { useCreateSpot, useUpdateSpot } from "../hooks/use-spot";

interface SpotFormProps {
  spot?: SpotDTO;
  onCancel?: () => void;
}

export function SpotForm({ spot, onCancel }: SpotFormProps) {
  const [name, setName] = useState(spot?.name ?? "");
  const [active, setActive] = useState(spot?.active ?? true);

  const toastManager = Toast.useToastManager();

  const createSpot = useCreateSpot();
  const updateSpot = useUpdateSpot();

  const isEditing = !!spot;
  const isPending = createSpot.isPending || updateSpot.isPending;

  function handleSubmit(event: SyntheticEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!name.trim()) {
      toastManager.add({
        title: "Informe o nome da mesa.",
      });
      return;
    }

    if (spot) {
      updateSpot.mutate(
        {
          id: spot.id,
          data: {
            name: name.trim(),
            active,
          },
        },
        {
          onSuccess: () => {
            toastManager.add({
              title: "Mesa atualizada com sucesso!",
            });

            onCancel?.();
          },
          onError: () => {
            toastManager.add({
              title: "Erro ao atualizar mesa.",
            });
          },
        }
      );
    } else {
      createSpot.mutate(
        {
          name: name.trim(),
        },
        {
          onSuccess: () => {
            toastManager.add({
              title: "Mesa cadastrada com sucesso!",
            });

            setName("");
            setActive(true);
          },
          onError: () => {
            toastManager.add({
              title: "Erro ao cadastrar mesa.",
            });
          },
        }
      );
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="spot-name">
          Nome da mesa
        </Label>

        <Input
          id="spot-name"
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder="Informe o nome da mesa"
          maxLength={60}
          required
        />
      </div>

      <div className="flex items-center gap-2">
        <Checkbox
          id="spot-active"
          checked={active}
          onCheckedChange={(checked) => setActive(checked === true)}
          disabled={!isEditing}
        />

        <Label htmlFor="spot-active">
          Mesa ativa
        </Label>
      </div>

      <div className="flex gap-2">
        <Button type="submit" disabled={isPending}>
          {isPending
            ? "Salvando..."
            : isEditing
              ? "Salvar alterações"
              : "Cadastrar"}
        </Button>

        {isEditing && (
          <Button
            type="button"
            variant="outline"
            onClick={onCancel}
            disabled={isPending}
          >
            Cancelar
          </Button>
        )}
      </div>
    </form>
  );
}
