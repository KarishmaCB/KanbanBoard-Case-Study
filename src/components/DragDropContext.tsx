import React from "react";
import {
  DndContext,
  PointerSensor,
  KeyboardSensor,
  useSensor,
  useSensors,
  DragEndEvent,
} from "@dnd-kit/core";
import { sortableKeyboardCoordinates } from "@dnd-kit/sortable";

interface Props {
  onDragEnd: (event: DragEndEvent) => void;
  children: React.ReactNode;
}

export const DragDropContext: React.FC<Props> = ({ onDragEnd, children }) => {
  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

  return (
    <DndContext
      sensors={sensors}
      onDragEnd={onDragEnd}
      accessibility={{
        announcements: {
          onDragStart: () => "Picked up item",
          onDragOver: () => "Moving over drop zone",
          onDragEnd: () => "Dropped item",
          onDragCancel: () => "Drag cancelled",
        },
      }}
    >
      {children}
    </DndContext>
  );
};
