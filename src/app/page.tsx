"use client";
import { useState } from "react";
import {
  DndContext,
  DragEndEvent,
  DragOverEvent,
  DragStartEvent,
  PointerSensor,
  TouchSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import {
  horizontalListSortingStrategy,
  SortableContext,
  useSortable,
  arrayMove,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import {
  MapIcon,
  MusicalNoteIcon,
  ChatBubbleBottomCenterIcon,
  XMarkIcon,
} from "@heroicons/react/24/outline";

// 定义面板类型
interface Panel {
  id: string;
  title: string;
  icon: React.ReactNode;
  isOpen: boolean;
}

// 初始面板数据
const initialPanels: Panel[] = [
  {
    id: "map",
    title: "Map",
    icon: <MapIcon className="w-6 h-6" />,
    isOpen: true,
  },
  {
    id: "music",
    title: "Music",
    icon: <MusicalNoteIcon className="w-6 h-6" />,
    isOpen: true,
  },
  {
    id: "chat",
    title: "Chat",
    icon: <ChatBubbleBottomCenterIcon className="w-6 h-6" />,
    isOpen: true,
  },
];

// 可拖拽面板组件
const SortablePanel = ({
  panel,
  index,
  closePanel,
}: {
  panel: Panel;
  index: number;
  closePanel: (id: string) => void;
}) => {
  const { attributes, listeners, setNodeRef, transform, transition } =
    useSortable({
      id: panel.id,
    });

  const style = {
    transform: CSS.Translate.toString(transform),
    transition,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className="dnd-sortable panel flex h-screen cursor-grab flex-col border-r border-border bg-white active:cursor-grabbing"
      {...attributes}
      {...listeners}
      suppressHydrationWarning>
      <div className="flex h-10 items-center justify-between px-4 bg-[#f4f4f4]">
        <h2 className="font-medium">{panel.title}</h2>
        <button
          className="cursor-pointer p-1 transition-colors"
          onPointerDown={event => event.stopPropagation()}
          onClick={() => closePanel(panel.id)}>
          <XMarkIcon className="w-5 h-5" />
        </button>
      </div>
      <div className="flex-1 p-4">{/* 面板内容 */}</div>
    </div>
  );
};

// 侧边栏图标组件
const SidebarIcon = ({
  panel,
  togglePanel,
}: {
  panel: Panel;
  togglePanel: (id: string) => void;
}) => {
  return (
    <button
      className={`sidebar-icon flex flex-col items-center py-4 px-2 ${panel.isOpen ? "opacity-100" : "opacity-40"}`}
      onClick={() => togglePanel(panel.id)}>
      {panel.icon}
      <span className="text-xs mt-1">{panel.title}</span>
    </button>
  );
};

// 主页面组件
export default function Home() {
  const [panels, setPanels] = useState<Panel[]>(initialPanels);

  // 切换面板的打开/关闭状态
  const togglePanel = (id: string) => {
    setPanels(items =>
      items.map(panel =>
        panel.id === id ? { ...panel, isOpen: !panel.isOpen } : panel,
      ),
    );
  };

  // 仅关闭面板（用于顶部关闭按钮）
  const closePanel = (id: string) => {
    setPanels(items =>
      items.map(panel =>
        panel.id === id ? { ...panel, isOpen: false } : panel,
      ),
    );
  };

  // 处理拖拽开始事件
  const handleDragStart = (event: DragStartEvent) => {
    // 可以在这里添加拖拽开始的逻辑
  };

  // 处理拖拽结束事件，更新面板顺序
  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    if (active.id !== over?.id) {
      setPanels(items => {
        const oldIndex = items.findIndex(item => item.id === active.id);
        const newIndex = items.findIndex(item => item.id === over?.id);
        return arrayMove(items, oldIndex, newIndex);
      });
    }
  };

  // 处理拖拽过程中的事件
  const handleDragOver = (event: DragOverEvent) => {
    // 可以在这里添加拖拽过程中的逻辑
  };

  // 使用传感器
  const sensors = useSensors(useSensor(PointerSensor), useSensor(TouchSensor));

  return (
    <div className="flex flex-row h-screen overflow-hidden">
      {/* 左侧侧边栏 */}
      <div className="w-16 border-r border-border flex flex-col items-center py-4 bg-background">
        {panels.map(panel => (
          <SidebarIcon key={panel.id} panel={panel} togglePanel={togglePanel} />
        ))}
      </div>

      {/* 右侧面板容器 */}
      <div className="flex-1 overflow-hidden">
        <DndContext
          sensors={sensors}
          onDragStart={handleDragStart}
          onDragEnd={handleDragEnd}
          onDragOver={handleDragOver}>
          <SortableContext
            items={panels.filter(panel => panel.isOpen).map(panel => panel.id)}
            strategy={horizontalListSortingStrategy}>
            <div className="panel-container h-screen">
              {panels
                .filter(panel => panel.isOpen)
                .map((panel, index) => (
                  <SortablePanel
                    key={panel.id}
                    panel={panel}
                    index={index}
                    closePanel={closePanel}
                  />
                ))}
            </div>
          </SortableContext>
        </DndContext>
      </div>
    </div>
  );
}
